# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

project-root/
│
├── move/
│   └── Fundhub/               # Move akıllı sözleşmesi
│       ├── Move.toml
│       ├── README.md
│       └── sources/
│           ├── fundhub.move   # Maddi destek toplama modülü
│           └── badges.move    # (Boş bırakılabilir - NFT badge için)
│
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── src/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   │
│   │   ├── config/            # Sui yapılandırmaları
│   │   │   ├── suiClient.ts   # Sui TypeScript SDK client
│   │   │   └── constants.ts   # packageId, moduleName, contract addresses
│   │   │
│   │   ├── context/
│   │   │   └── WalletProvider.tsx   # Sui dApp Kit için
│   │   │
│   │   ├── modules/           # Web3 etkileşimleri
│   │   │   ├── donations.ts   # bağış yapma + verileri çekme
│   │   │   ├── badges.ts      # ileri aşamada NFT basma
│   │   │   └── volunteers.ts  # deneyim/gönüllülük için ileride
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   └── ClubDetail.tsx   # Her kulübe özel bağış video 
│   │   │
│   │   ├── components/
│   │   │   ├── DonationForm.tsx
│   │   │   ├── DonationHistory.tsx
│   │   │   ├── SupportCard.tsx
│   │   │   └── Stats.tsx
│   │   │
│   │   ├── utils/
│   │   │   ├── format.ts      # sayı/coin formatlama
│   │   │   ├── walrus.ts      # dosya upload için altyapı (şimdilik boş)
│   │   │   └── zkLogin.ts     # ileride entegre edilebilir
│   │   │
│   │   ├── styles/
│   │   │   └── globals.css
│   │   │
│   │   └── types/
│   │       └── donation.ts    # bağış tipi
│   │
│   └── public/
│       └── logo.svg
│
└── README.md


Transaction Digest: 3NvAh6byxuto2L1uFodcDRHuyLk8smycFdA22YHRP2Xs
╭──────────────────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Transaction Data                                                                                             │
├──────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Sender: 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b                                   │
│ Gas Owner: 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b                                │
│ Gas Budget: 15003600 MIST                                                                                    │
│ Gas Price: 1000 MIST                                                                                         │
│ Gas Payment:                                                                                                 │
│  ┌──                                                                                                         │
│  │ ID: 0x1e2b5c8a5edb215616ea46f19e15a89dfb2012da1cce32350ccf6dfdbb78115c                                    │
│  │ Version: 668488910                                                                                        │
│  │ Digest: JBeuruBShmFsqV1U9oX7tUiLhR1TacGEcEJ1mVa5cizm                                                      │
│  └──                                                                                                         │
│                                                                                                              │
│ Transaction Kind: Programmable                                                                               │
│ ╭──────────────────────────────────────────────────────────────────────────────────────────────────────────╮ │
│ │ Input Objects                                                                                            │ │
│ ├──────────────────────────────────────────────────────────────────────────────────────────────────────────┤ │
│ │ 0   Pure Arg: Type: address, Value: "0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b" │ │
│ ╰──────────────────────────────────────────────────────────────────────────────────────────────────────────╯ │
│ ╭─────────────────────────────────────────────────────────────────────────╮                                  │
│ │ Commands                                                                │                                  │
│ ├─────────────────────────────────────────────────────────────────────────┤                                  │
│ │ 0  Publish:                                                             │                                  │
│ │  ┌                                                                      │                                  │
│ │  │ Dependencies:                                                        │                                  │
│ │  │   0x0000000000000000000000000000000000000000000000000000000000000001 │                                  │
│ │  │   0x0000000000000000000000000000000000000000000000000000000000000002 │                                  │
│ │  └                                                                      │                                  │
│ │                                                                         │                                  │
│ │ 1  TransferObjects:                                                     │                                  │
│ │  ┌                                                                      │                                  │
│ │  │ Arguments:                                                           │                                  │
│ │  │   Result 0                                                           │                                  │
│ │  │ Address: Input  0                                                    │                                  │
│ │  └                                                                      │                                  │
│ ╰─────────────────────────────────────────────────────────────────────────╯                                  │
│                                                                                                              │
│ Signatures:                                                                                                  │
│    wrdpp9t3NarFhHYf2IzlDAofba6ebAdNMKLuy3x4HwFxxFGL8Udk7GmEk3BeDbps/Jd9HiizQWGDf2eCxU1qCA==                  │
│                                                                                                              │
╰──────────────────────────────────────────────────────────────────────────────────────────────────────────────╯
╭───────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Transaction Effects                                                                               │
├───────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Digest: 3NvAh6byxuto2L1uFodcDRHuyLk8smycFdA22YHRP2Xs                                              │
│ Status: Success                                                                                   │
│ Executed Epoch: 933                                                                               │
│                                                                                                   │
│ Created Objects:                                                                                  │
│  ┌──                                                                                              │
│  │ ID: 0x1cf9fe453d6548bb81be75ad38176543978e77ecae55e5c184f5ec57338ee836                         │
│  │ Owner: Shared( 668488911 )                                                                     │
│  │ Version: 668488911                                                                             │
│  │ Digest: AqpGJa2hoMBoxhNnYVATpXnjiAUMzPVYJ4aGJB2xHg1x                                           │
│  └──                                                                                              │
│  ┌──                                                                                              │
│  │ ID: 0xc8845fc966b1d4d6039a1a260f1a7c358cba9c4452ff9a107ba21a5409f2c2f7                         │
│  │ Owner: Account Address ( 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b )  │
│  │ Version: 668488911                                                                             │
│  │ Digest: 8aBLXyX7Usi5iurrxkDBF1hPNnduGqi7r55a2ownfmN6                                           │
│  └──                                                                                              │
│  ┌──                                                                                              │
│  │ ID: 0xdb2560c2b73bf34cae73381bb5382561b98f3d9af3510d88895f2375395b3479                         │
│  │ Owner: Immutable                                                                               │
│  │ Version: 1                                                                                     │
│  │ Digest: 8ehB3FyPr5XRde9xZGucPsXw7HvphRb2CvAp7sxHwCWA                                           │
│  └──                                                                                              │
│ Mutated Objects:                                                                                  │
│  ┌──                                                                                              │
│  │ ID: 0x1e2b5c8a5edb215616ea46f19e15a89dfb2012da1cce32350ccf6dfdbb78115c                         │
│  │ Owner: Account Address ( 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b )  │
│  │ Version: 668488911                                                                             │
│  │ Digest: Ex36MCDhe9rNWZ3zGghucbCEBqndW1n8BxqESssEk2nJ                                           │
│  └──                                                                                              │
│ Gas Object:                                                                                       │
│  ┌──                                                                                              │
│  │ ID: 0x1e2b5c8a5edb215616ea46f19e15a89dfb2012da1cce32350ccf6dfdbb78115c                         │
│  │ Owner: Account Address ( 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b )  │
│  │ Version: 668488911                                                                             │
│  │ Digest: Ex36MCDhe9rNWZ3zGghucbCEBqndW1n8BxqESssEk2nJ                                           │
│  └──                                                                                              │
│ Gas Cost Summary:                                                                                 │
│    Storage Cost: 13003600 MIST                                                                    │
│    Computation Cost: 1000000 MIST                                                                 │
│    Storage Rebate: 978120 MIST                                                                    │
│    Non-refundable Storage Fee: 9880 MIST                                                          │
│                                                                                                   │
│ Transaction Dependencies:                                                                         │
│    5iMW4cq1M7sULbEG2PgD295HwyTRZg4N3vaPpYdD1YqY                                                   │
│    5q9ca312tG6wp89ge4Mc6JjJa6YLU9QNAi9f1Kz9s3iX                                                   │
│    Dd9pn1zFcSJjinxQewFd2gQdR4XKsHxFioD5MYnwLZQz                                                   │
╰───────────────────────────────────────────────────────────────────────────────────────────────────╯
╭─────────────────────────────╮
│ No transaction block events │
╰─────────────────────────────╯

╭──────────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Object Changes                                                                                       │
├──────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Created Objects:                                                                                     │
│  ┌──                                                                                                 │
│  │ ObjectID: 0x1cf9fe453d6548bb81be75ad38176543978e77ecae55e5c184f5ec57338ee836                      │
│  │ Sender: 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b                        │
│  │ Owner: Shared( 668488911 )                                                                        │
│  │ ObjectType: 0xdb2560c2b73bf34cae73381bb5382561b98f3d9af3510d88895f2375395b3479::fundhub::FundHub  │
│  │ Version: 668488911                                                                                │
│  │ Digest: AqpGJa2hoMBoxhNnYVATpXnjiAUMzPVYJ4aGJB2xHg1x                                              │
│  └──                                                                                                 │
│  ┌──                                                                                                 │
│  │ ObjectID: 0xc8845fc966b1d4d6039a1a260f1a7c358cba9c4452ff9a107ba21a5409f2c2f7                      │
│  │ Sender: 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b                        │
│  │ Owner: Account Address ( 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b )     │
│  │ ObjectType: 0x2::package::UpgradeCap                                                              │
│  │ Version: 668488911                                                                                │
│  │ Digest: 8aBLXyX7Usi5iurrxkDBF1hPNnduGqi7r55a2ownfmN6                                              │
│  └──                                                                                                 │
│ Mutated Objects:                                                                                     │
│  ┌──                                                                                                 │
│  │ ObjectID: 0x1e2b5c8a5edb215616ea46f19e15a89dfb2012da1cce32350ccf6dfdbb78115c                      │
│  │ Sender: 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b                        │
│  │ Owner: Account Address ( 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b )     │
│  │ ObjectType: 0x2::coin::Coin<0x2::sui::SUI>                                                        │
│  │ Version: 668488911                                                                                │
│  │ Digest: Ex36MCDhe9rNWZ3zGghucbCEBqndW1n8BxqESssEk2nJ                                              │
│  └──                                                                                                 │
│ Published Objects:                                                                                   │
│  ┌──                                                                                                 │
│  │ PackageID: 0xdb2560c2b73bf34cae73381bb5382561b98f3d9af3510d88895f2375395b3479                     │
│  │ Version: 1                                                                                        │
│  │ Digest: 8ehB3FyPr5XRde9xZGucPsXw7HvphRb2CvAp7sxHwCWA                                              │
│  │ Modules: fundhub                                                                                  │
│  └──                                                                                                 │
╰──────────────────────────────────────────────────────────────────────────────────────────────────────╯
╭───────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Balance Changes                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────────────────────┤
│  ┌──                                                                                              │
│  │ Owner: Account Address ( 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b )  │
│  │ CoinType: 0x2::sui::SUI                                                                        │
│  │ Amount: -13025480                                                                              │
│  └──                                                                                              │
╰───────────────────────────────────────────────────────────────────────────────────────────────────╯




╭──────────────────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Transaction Data                                                                                             │
├──────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Sender: 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b                                   │
│ Gas Owner: 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b                                │
│ Gas Budget: 15474800 MIST                                                                                    │
│ Gas Price: 1000 MIST                                                                                         │
│ Gas Payment:                                                                                                 │
│  ┌──                                                                                                         │
│  │ ID: 0x1e2b5c8a5edb215616ea46f19e15a89dfb2012da1cce32350ccf6dfdbb78115c                                    │
│  │ Version: 668488911                                                                                        │
│  │ Digest: Ex36MCDhe9rNWZ3zGghucbCEBqndW1n8BxqESssEk2nJ                                                      │
│  └──                                                                                                         │
│                                                                                                              │
│ Transaction Kind: Programmable                                                                               │
│ ╭──────────────────────────────────────────────────────────────────────────────────────────────────────────╮ │
│ │ Input Objects                                                                                            │ │
│ ├──────────────────────────────────────────────────────────────────────────────────────────────────────────┤ │
│ │ 0   Pure Arg: Type: address, Value: "0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b" │ │
│ ╰──────────────────────────────────────────────────────────────────────────────────────────────────────────╯ │
│ ╭─────────────────────────────────────────────────────────────────────────╮                                  │
│ │ Commands                                                                │                                  │
│ ├─────────────────────────────────────────────────────────────────────────┤                                  │
│ │ 0  Publish:                                                             │                                  │
│ │  ┌                                                                      │                                  │
│ │  │ Dependencies:                                                        │                                  │
│ │  │   0x0000000000000000000000000000000000000000000000000000000000000001 │                                  │
│ │  │   0x0000000000000000000000000000000000000000000000000000000000000002 │                                  │
│ │  └                                                                      │                                  │
│ │                                                                         │                                  │
│ │ 1  TransferObjects:                                                     │                                  │
│ │  ┌                                                                      │                                  │
│ │  │ Arguments:                                                           │                                  │
│ │  │   Result 0                                                           │                                  │
│ │  │ Address: Input  0                                                    │                                  │
│ │  └                                                                      │                                  │
│ ╰─────────────────────────────────────────────────────────────────────────╯                                  │
│                                                                                                              │
│ Signatures:                                                                                                  │
│    u9pHkqG7bI6Oc/8mXBhJv4362AtzDKBrXp//xsyF8TX5FjrydFOCgToXS1I/zGcjQKmyy9Nc9BnPrpne7AFhBw==                  │
│                                                                                                              │
╰──────────────────────────────────────────────────────────────────────────────────────────────────────────────╯
╭───────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Transaction Effects                                                                               │
├───────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Digest: E8voirwJGzsAJkstWKZKZ6FJzodySuD7dpqMT2BwwEvp                                              │
│ Status: Success                                                                                   │
│ Executed Epoch: 933                                                                               │
│                                                                                                   │
│ Created Objects:                                                                                  │
│  ┌──                                                                                              │
│  │ ID: 0x742a9fab2e08dba11ac7c3a9767a392c065bea09e38914e9da7ec6242f3f0e2a                         │
│  │ Owner: Immutable                                                                               │
│  │ Version: 1                                                                                     │
│  │ Digest: 7kNamNE333Ld4utgn6oTBCvvE8Y7tVDaKMGgkMFJhcTD                                           │
│  └──                                                                                              │
│  ┌──                                                                                              │
│  │ ID: 0x7564c140059b558557246c4e6ec78b15bd7a89ce32ec85ea576a7fc863cf128c                         │
│  │ Owner: Shared( 668488912 )                                                                     │
│  │ Version: 668488912                                                                             │
│  │ Digest: Fay5FLKY8vQij1GG5bxnmnBueFEaECAu8JH6pDtt4KA                                            │
│  └──                                                                                              │
│  ┌──                                                                                              │
│  │ ID: 0xf0db4c5624102658f6b510a680091ef43313769599b39d27504e0e4141dfd924                         │
│  │ Owner: Account Address ( 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b )  │
│  │ Version: 668488912                                                                             │
│  │ Digest: HYQeHRwcbZALpu1j5Bi8f4QbJZe9XQuVhipGp8hopz5M                                           │
│  └──                                                                                              │
│ Mutated Objects:                                                                                  │
│  ┌──                                                                                              │
│  │ ID: 0x1e2b5c8a5edb215616ea46f19e15a89dfb2012da1cce32350ccf6dfdbb78115c                         │
│  │ Owner: Account Address ( 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b )  │
│  │ Version: 668488912                                                                             │
│  │ Digest: AC8tp2rZJyXuVcggUDP5A8za7fx6hPHtfTi5tHfEEAjd                                           │
│  └──                                                                                              │
│ Gas Object:                                                                                       │
│  ┌──                                                                                              │
│  │ ID: 0x1e2b5c8a5edb215616ea46f19e15a89dfb2012da1cce32350ccf6dfdbb78115c                         │
│  │ Owner: Account Address ( 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b )  │
│  │ Version: 668488912                                                                             │
│  │ Digest: AC8tp2rZJyXuVcggUDP5A8za7fx6hPHtfTi5tHfEEAjd                                           │
│  └──                                                                                              │
│ Gas Cost Summary:                                                                                 │
│    Storage Cost: 13474800 MIST                                                                    │
│    Computation Cost: 1000000 MIST                                                                 │
│    Storage Rebate: 978120 MIST                                                                    │
│    Non-refundable Storage Fee: 9880 MIST                                                          │
│                                                                                                   │
│ Transaction Dependencies:                                                                         │
│    3NvAh6byxuto2L1uFodcDRHuyLk8smycFdA22YHRP2Xs                                                   │
│    5iMW4cq1M7sULbEG2PgD295HwyTRZg4N3vaPpYdD1YqY                                                   │
│    Dd9pn1zFcSJjinxQewFd2gQdR4XKsHxFioD5MYnwLZQz                                                   │
╰───────────────────────────────────────────────────────────────────────────────────────────────────╯
╭─────────────────────────────╮
│ No transaction block events │
╰─────────────────────────────╯

╭──────────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Object Changes                                                                                       │
├──────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Created Objects:                                                                                     │
│  ┌──                                                                                                 │
│  │ ObjectID: 0x7564c140059b558557246c4e6ec78b15bd7a89ce32ec85ea576a7fc863cf128c                      │
│  │ Sender: 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b                        │
│  │ Owner: Shared( 668488912 )                                                                        │
│  │ ObjectType: 0x742a9fab2e08dba11ac7c3a9767a392c065bea09e38914e9da7ec6242f3f0e2a::fundhub::FundHub  │
│  │ Version: 668488912                                                                                │
│  │ Digest: Fay5FLKY8vQij1GG5bxnmnBueFEaECAu8JH6pDtt4KA                                               │
│  └──                                                                                                 │
│  ┌──                                                                                                 │
│  │ ObjectID: 0xf0db4c5624102658f6b510a680091ef43313769599b39d27504e0e4141dfd924                      │
│  │ Sender: 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b                        │
│  │ Owner: Account Address ( 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b )     │
│  │ ObjectType: 0x2::package::UpgradeCap                                                              │
│  │ Version: 668488912                                                                                │
│  │ Digest: HYQeHRwcbZALpu1j5Bi8f4QbJZe9XQuVhipGp8hopz5M                                              │
│  └──                                                                                                 │
│ Mutated Objects:                                                                                     │
│  ┌──                                                                                                 │
│  │ ObjectID: 0x1e2b5c8a5edb215616ea46f19e15a89dfb2012da1cce32350ccf6dfdbb78115c                      │
│  │ Sender: 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b                        │
│  │ Owner: Account Address ( 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b )     │
│  │ ObjectType: 0x2::coin::Coin<0x2::sui::SUI>                                                        │
│  │ Version: 668488912                                                                                │
│  │ Digest: AC8tp2rZJyXuVcggUDP5A8za7fx6hPHtfTi5tHfEEAjd                                              │
│  └──                                                                                                 │
│ Published Objects:                                                                                   │
│  ┌──                                                                                                 │
│  │ PackageID: 0x742a9fab2e08dba11ac7c3a9767a392c065bea09e38914e9da7ec6242f3f0e2a                     │
│  │ Version: 1                                                                                        │
│  │ Digest: 7kNamNE333Ld4utgn6oTBCvvE8Y7tVDaKMGgkMFJhcTD                                              │
│  │ Modules: fundhub                                                                                  │
│  └──                                                                                                 │
╰──────────────────────────────────────────────────────────────────────────────────────────────────────╯
╭───────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Balance Changes                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────────────────────┤
│  ┌──                                                                                              │
│  │ Owner: Account Address ( 0xea1cf894c4d8317f00b1fde6c3dafddcf3099b6fbb262b7d5065601adc2dce3b )  │
│  │ CoinType: 0x2::sui::SUI                                                                        │
│  │ Amount: -13496680                                                                              │
│  └──                                                                                              │
╰───────────────────────────────────────────────────────────────────────────────────────────────────╯
