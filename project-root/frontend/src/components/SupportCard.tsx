import React from 'react';

// Reusing the card style from Home.tsx for consistency
const styles: { [key: string]: React.CSSProperties } = {
  supportCard: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.05)',
    marginTop: '2rem',
    textAlign: 'center',
  },
  title: {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '1rem',
  },
  text: {
    fontSize: '1rem',
    color: '#555',
    lineHeight: '1.6',
  },
  link: {
    color: '#007bff',
    textDecoration: 'none',
    fontWeight: '600',
  },
};

const SupportCard: React.FC = () => {
  return (
    <div style={styles.supportCard}>
      <h3 style={styles.title}>About FundHub</h3>
      <p style={styles.text}>
        FundHub is a decentralized platform for creating and managing club
        funds on the Sui blockchain.
        <br />
        Start your own club or donate to an existing one to support the community.
      </p>
      <p style={styles.text}>
        Learn more about our mission at{' '}
        <a
          href="#"
          style={styles.link}
          onClick={(e) => e.preventDefault()} // Placeholder link
        >
          fundhub.dev
        </a>
        .
      </p>
    </div>
  );
};

export default SupportCard;
