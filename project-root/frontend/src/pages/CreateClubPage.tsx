import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Updated import
import { createClubTx, signAndExecuteTransaction } from "../modules/fundhub";

const CreateClubPage: React.FC = () => {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCreate = async () => {
    if (!name.trim()) {
      alert("Club name cannot be empty.");
      return;
    }

    setLoading(true);
    try {
      // 1. Build the transaction
      const tx = createClubTx(name);
      
      // 2. Sign and execute the transaction (using the dev keypair)
      await signAndExecuteTransaction(tx);
      
      alert("Club created successfully!");
      navigate("/"); // Go back to the home page
    } catch (e) {
      alert("An error occurred while creating the club.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create New Club</h1>
        <p style={styles.subtitle}>Start a new community fund on FundHub.</p>

        <input
          style={styles.input}
          placeholder="Enter club name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button style={styles.button} onClick={handleCreate} disabled={loading}>
          {loading ? "Creating..." : "Create Club"}
        </button>

        <button
          style={styles.backButton}
          onClick={() => navigate(-1)}
          disabled={loading}
        >
          ← Go Back
        </button>
      </div>
    </div>
  );
};

export default CreateClubPage;

// A more modern style matching the Home page
const styles: Record<string, React.CSSProperties> = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f0f2f5',
        padding: '2rem',
    },
    card: {
        width: '100%',
        maxWidth: '450px',
        padding: '2.5rem',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
        textAlign: 'center',
    },
    title: {
        fontSize: '2rem',
        fontWeight: 'bold',
        marginBottom: '0.5rem',
        color: '#333',
    },
    subtitle: {
        fontSize: '1rem',
        color: '#666',
        marginBottom: '2rem',
    },
    input: {
        width: '100%',
        padding: '0.8rem 1rem',
        fontSize: '1rem',
        borderRadius: '8px',
        border: '1px solid #ccc',
        marginBottom: '1.5rem',
        boxSizing: 'border-box', // Added for proper padding
    },
    button: {
        width: '100%',
        backgroundColor: '#007bff',
        color: 'white',
        padding: '0.8rem 1.5rem',
        borderRadius: '8px',
        border: 'none',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'background-color 0.2s',
    },
    backButton: {
        marginTop: '1rem',
        backgroundColor: 'transparent',
        color: '#555',
        padding: '8px 18px',
        borderRadius: '6px',
        border: 'none',
        fontSize: '0.9rem',
        cursor: 'pointer',
    },
};