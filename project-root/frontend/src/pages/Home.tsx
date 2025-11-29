import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getClubs, Club } from '../modules/fundhub';
import DonationForm from '../components/DonationForm';
import SupportCard from '../components/SupportCard';

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '2rem',
    backgroundColor: '#f0f2f5',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  header: {
    width: '100%',
    maxWidth: '900px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#333',
  },
  createButton: {
    padding: '0.8rem 1.5rem',
    fontSize: '1rem',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.2s, background-color 0.2s',
  },
  clubSection: {
    width: '100%',
    maxWidth: '900px',
  },
  clubCard: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.1)',
    marginBottom: '1.5rem',
  },
  clubHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  clubName: {
    fontSize: '1.8rem',
    fontWeight: '600',
  },
  clubBalance: {
    fontSize: '1.5rem',
    fontWeight: '500',
    color: '#28a745',
  },
  loadingText: {
    fontSize: '1.2rem',
    color: '#555',
  },
  noClubsContainer: {
    textAlign: 'center',
    marginTop: '4rem',
    padding: '2rem',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.1)',
  },
};

const Home: React.FC = () => {
  const [clubs, setClubs] = useState<Club[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const fetchClubs = useCallback(async () => {
    setIsLoading(true);
    try {
      const fetchedClubs = await getClubs();
      setClubs(fetchedClubs);
    } catch (error) {
      console.error('Error fetching clubs:', error);
      setClubs([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchClubs();
  }, [fetchClubs]);

  const handleDonationSuccess = () => {
    // Refresh the list of clubs after a successful donation
    fetchClubs();
  };

  const handleCreateClubClick = () => {
    navigate('/create-club');
  };
  
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>FundHub Clubs</h1>
        <button
          style={styles.createButton}
          onClick={handleCreateClubClick}
          onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          + Create New Club
        </button>
      </header>

      <main style={styles.clubSection}>
        {isLoading ? (
          <p style={styles.loadingText}>Loading clubs...</p>
        ) : clubs.length > 0 ? (
          clubs.map(club => (
            <div key={club.id} style={styles.clubCard}>
              <div style={styles.clubHeader}>
                <h2 style={styles.clubName}>{club.name} (ID: {club.id})</h2>
                <p style={styles.clubBalance}>
                  Balance: {club.balance.toLocaleString()} SUI
                </p>
              </div>
              <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '1.5rem 0' }} />
              <div>
                <h3 style={{ marginBottom: '1rem', fontWeight: '600' }}>Make a Donation</h3>
                <DonationForm clubIndex={club.id} onSuccess={handleDonationSuccess} />
              </div>
            </div>
          ))
        ) : (
          <div style={styles.noClubsContainer}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>No clubs found.</h2>
            <p>Be the first to create a new club and start fundraising!</p>
          </div>
        
        )}
        <SupportCard />
      </main>
    </div>
  );
};
export default Home;
