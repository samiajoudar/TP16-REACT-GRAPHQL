import React, { useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { ADD_TRANSACTION } from '../graphql/mutations';
import { GET_ALL_COMPTES, GET_ALL_TRANSACTIONS } from '../graphql/queries';

const TransactionForm = () => {
  const [type, setType] = useState('DEPOT');
  const [montant, setMontant] = useState('');
  const [compteId, setCompteId] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  
  const { data: comptesData, loading: comptesLoading } = useQuery(GET_ALL_COMPTES);
  const [addTransaction, { loading }] = useMutation(ADD_TRANSACTION, {
    refetchQueries: [{ query: GET_ALL_COMPTES }, { query: GET_ALL_TRANSACTIONS }],
    onError: (error) => {
      setError(error.message || 'Une erreur est survenue lors de l\'ajout de la transaction');
      setSuccess(false);
    },
    onCompleted: () => {
      setSuccess(true);
      setError(null);
      setMontant('');
      setType('DEPOT');
      setCompteId('');
      setTimeout(() => setSuccess(false), 3000);
    },
  });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    
    if (!compteId) {
      setError('Veuillez sélectionner un compte');
      return;
    }
    
    const montantValue = parseFloat(montant);
    
    // Validation
    if (isNaN(montantValue) || montantValue <= 0) {
      setError('Le montant doit être un nombre positif');
      return;
    }
    
    try {
      await addTransaction({
        variables: {
          transactionRequest: {
            type,
            montant: montantValue,
            compteId,
          },
        },
      });
    } catch (error) {
      // L'erreur est gérée par onError
      console.error('Erreur lors de l\'ajout de la transaction :', error);
    }
  };
  
  if (comptesLoading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-center py-4">Chargement des comptes...</p>
      </div>
    );
  }
  
  const hasComptes = comptesData?.allComptes?.length > 0;
  
  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Ajouter une Transaction</h2>
      
      {!hasComptes && (
        <div className="mb-4 p-3 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded-md">
          Aucun compte disponible. Veuillez d'abord créer un compte.
        </div>
      )}
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
          {error}
        </div>
      )}
      
      {success && (
        <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-md">
          Transaction ajoutée avec succès !
        </div>
      )}
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Compte :
        </label>
        <select
          value={compteId}
          onChange={(e) => {
            setCompteId(e.target.value);
            setError(null);
          }}
          required
          disabled={loading || !hasComptes}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
        >
          <option value="">Sélectionnez un compte</option>
          {comptesData?.allComptes?.map((compte) => (
            <option key={compte.id} value={compte.id}>
              {compte.type} - Solde: {compte.solde}€ (ID: {compte.id})
            </option>
          ))}
        </select>
      </div>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Type :
        </label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
          disabled={loading || !hasComptes}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
        >
          <option value="DEPOT">Dépôt</option>
          <option value="RETRAIT">Retrait</option>
        </select>
      </div>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Montant :
        </label>
        <input
          type="number"
          step="0.01"
          min="0.01"
          value={montant}
          onChange={(e) => {
            setMontant(e.target.value);
            setError(null);
          }}
          required
          placeholder="Entrez le montant"
          disabled={loading || !hasComptes}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
        />
      </div>
      
      <button
        type="submit"
        disabled={loading || !hasComptes}
        className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? 'Ajout en cours...' : 'Ajouter la transaction'}
      </button>
    </form>
  );
};

export default TransactionForm;

