import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SAVE_COMPTE } from '../graphql/mutations';
import { GET_ALL_COMPTES } from '../graphql/queries';

const CreateCompte = () => {
  const [solde, setSolde] = useState('');
  const [type, setType] = useState('COURANT');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  
  const [saveCompte, { loading }] = useMutation(SAVE_COMPTE, {
    refetchQueries: [{ query: GET_ALL_COMPTES }],
    onError: (error) => {
      setError(error.message || 'Une erreur est survenue lors de la création du compte');
      setSuccess(false);
    },
    onCompleted: () => {
      setSuccess(true);
      setError(null);
      setSolde('');
      setType('COURANT');
      setTimeout(() => setSuccess(false), 3000);
    },
  });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    
    const soldeValue = parseFloat(solde);
    
    // Validation
    if (isNaN(soldeValue) || soldeValue < 0) {
      setError('Le solde doit être un nombre positif');
      return;
    }
    
    try {
      await saveCompte({
        variables: {
          compte: {
            solde: soldeValue,
            type,
          },
        },
      });
    } catch (error) {
      // L'erreur est gérée par onError
      console.error('Erreur lors de la création du compte :', error);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Créer un Compte</h2>
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
          {error}
        </div>
      )}
      
      {success && (
        <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-md">
          Compte créé avec succès !
        </div>
      )}
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Solde :
        </label>
        <input
          type="number"
          step="0.01"
          min="0"
          value={solde}
          onChange={(e) => {
            setSolde(e.target.value);
            setError(null);
          }}
          required
          placeholder="Entrez le solde initial"
          disabled={loading}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
        />
      </div>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Type :
        </label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
          disabled={loading}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
        >
          <option value="COURANT">Courant</option>
          <option value="EPARGNE">Épargne</option>
        </select>
      </div>
      
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? 'Création en cours...' : 'Créer un compte'}
      </button>
    </form>
  );
};

export default CreateCompte;

