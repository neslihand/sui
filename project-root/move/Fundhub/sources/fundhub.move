module fundhub::fundhub {
    // Move 2024'te UID, TxContext ve transfer otomatik gelir, tekrar eklemeye gerek yoktur.
    
    use sui::coin::{Self, Coin};
    use sui::sui::SUI; 
    use sui::table::{Self, Table};
    use sui::balance::{Self, Balance}; 
    use std::string::String;

    public struct ClubFund has key, store {
        id: UID,
        name: String,
        balance: Balance<SUI>, 
    }

    public struct FundHub has key {
        id: UID,
        clubs: Table<u64, ClubFund>,
        next_id: u64,
    }

    // Modül başlatıldığında çalışır (init)
    fun init(ctx: &mut TxContext) {
        let hub = FundHub {
            id: object::new(ctx),
            clubs: table::new(ctx),
            next_id: 0,
        };
        // Hub nesnesini paylaşarak herkesin erişimine açıyoruz
        transfer::share_object(hub);
    }

    // 'name' parametresi şimdilik kullanılmadığı için '_name' yaptık.
    public fun create_club(hub: &mut FundHub, name: String, ctx: &mut TxContext) {
        let id = object::new(ctx);
        let club = ClubFund { 
            id, 
            // Başlangıçta bakiye 0
            name,
            balance: balance::zero() 
        };
        
        table::add(&mut hub.clubs, hub.next_id, club);
        hub.next_id = hub.next_id + 1;
    }

    public fun donate(hub: &mut FundHub, club_index: u64, coin: Coin<SUI>, _ctx: &mut TxContext) {
        // Tablodan ilgili kulübü alıyoruz
        let club = table::borrow_mut(&mut hub.clubs, club_index);
        
        // Gelen Coin nesnesini Balance'a çeviriyoruz
        let coin_balance = coin::into_balance(coin);
        
        // Kulübün bakiyesine ekliyoruz (Coin artık yok edildi ve bakiyeye dönüştü)
        balance::join(&mut club.balance, coin_balance);
    }
    
    // --- Helper / Getter Fonksiyonları ---

    // Kulübün bakiyesini okumak için (Testlerde ve Frontend'de işe yarar)
    public fun get_club_balance(hub: &FundHub, club_index: u64): u64 {
        let club = table::borrow(&hub.clubs, club_index);
        balance::value(&club.balance)
    }

    // Testlerin init fonksiyonunu çağırabilmesi için özel bir fonksiyon
    #[test_only]
    public fun init_for_testing(ctx: &mut TxContext) {
        init(ctx);
    }
    
    // ====================================================================
    // DAHİLİ TESTLER (INLINE TESTS)
    // ====================================================================
    
    #[test_only]
    use sui::test_scenario;
    #[test_only]
    const ADMIN: address = @0xA;
    #[test_only]
    const USER1: address = @0xB;

    // Tek bir test senaryosunda kulüp oluşturma ve bağış yapma işlemini test eder.
    #[test]
    fun test_create_club_and_donate() {
        // 1. Senaryoyu başlat (Admin ile)
        let mut scenario = test_scenario::begin(ADMIN);
        
        // FundHub nesnesini oluştur
        {
            init_for_testing(scenario.ctx());
        };

        // 2. İşlem: Admin (0xA) yeni bir kulüp oluşturur (ID 0)
        scenario.next_tx(ADMIN);
        {
            // Paylaşılan FundHub nesnesini ödünç al
            let mut hub = scenario.take_shared<FundHub>();
            
            create_club(&mut hub, "Test Club", scenario.ctx());
            
            // Başlangıç bakiyesinin 0 olduğunu kontrol et
            let initial_balance = get_club_balance(&hub, 0);
            assert!(initial_balance == 0, 101); 
            
            // Nesneyi sisteme geri bırak
            test_scenario::return_shared(hub);
        };

        // 3. İşlem: USER1 (0xB) kulübe bağış yapar
        scenario.next_tx(USER1);
        {
            let mut hub = scenario.take_shared<FundHub>();
            
            // 250 SUI'lik bir coin oluştur
            let donation_amount = 250;
            let coin = coin::mint_for_testing<SUI>(donation_amount, scenario.ctx());
            
            // 0 ID'li kulübe bağış yap
            donate(&mut hub, 0, coin, scenario.ctx());
            
            // Bakiyenin 250 olup olmadığını kontrol et
            let balance = get_club_balance(&hub, 0);
            assert!(balance == 250, 102); 
            
            test_scenario::return_shared(hub);
        };
        
        // 4. İşlem: USER1 tekrar bağış yapar
        scenario.next_tx(USER1);
        {
            let mut hub = scenario.take_shared<FundHub>();
            
            // 50 SUI'lik ikinci bir coin oluştur
            let donation_amount_2 = 50;
            let coin = coin::mint_for_testing<SUI>(donation_amount_2, scenario.ctx());
            
            // 0 ID'li kulübe bağış yap
            donate(&mut hub, 0, coin, scenario.ctx());
            
            // Toplam bakiyenin 250 + 50 = 300 olup olmadığını kontrol et
            let total_balance = get_club_balance(&hub, 0);
            assert!(total_balance == 300, 103); 
            
            test_scenario::return_shared(hub);
        };


        // Senaryoyu bitir
        scenario.end();
    }
}