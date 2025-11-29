import React, { useState } from 'react';
import { donateToClubTx, signAndExecuteTransaction } from '../modules/fundhub';

// Styles for the form
const styles: { [key: string]: React.CSSProperties } = {
  formContainer: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  },
  input: {
    padding: '0.8rem 1rem',
    fontSize: '1rem',
    borderRadius: '8px',
    border: '1px solid #ccc',
    flexGrow: 1,
  },
  button: {
    padding: '0.8rem 1.5rem',
    fontSize: '1rem',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  buttonDisabled: {
    backgroundColor: '#6c757d',
    cursor: 'not-allowed',
  },
};

interface Props {
  clubIndex: number;
  onSuccess?: () => void; // Optional callback for success
}

const DonationForm: React.FC<Props> = ({ clubIndex, onSuccess }) => {
  const [amount, setAmount] = useState<number>(10); // Default to a reasonable amount
  const [loading, setLoading] = useState(false);

  const handleDonate = async () => {
    if (amount <= 0) {
      alert('Please enter a valid donation amount.');
      return;
    }
    setLoading(true);
    try {
      // 1. Build the transaction
      const tx = donateToClubTx(clubIndex, amount * 1_000_000_000); // Assuming SUI has 9 decimals (MIST)
      
      // 2. Sign and execute the transaction (using the dev keypair for now)
      await signAndExecuteTransaction(tx);
      
      console.log('Donation successful!');
      if (onSuccess) {
        onSuccess();
      }
      setAmount(10); // Reset after donation
    } catch (e) {
      console.error('Donation failed:', e);
      alert('Donation failed. Please check the console for details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.formContainer}>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        style={styles.input}
        placeholder="e.g., 10 SUI"
        min="1"
      />
      <button
        onClick={handleDonate}
        disabled={loading}
        style={{
          ...styles.button,
          ...(loading ? styles.buttonDisabled : {}),
        }}
      >
        {loading ? 'Donating...' : 'Donate'}
      </button>
    </div>
  );
};

export default DonationForm;
