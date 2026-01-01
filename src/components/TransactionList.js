import React from "react";
import { useQuery } from "@apollo/client";
import { GET_ALL_TRANSACTIONS } from "../graphql/queries";

const TransactionList = () => {
  const { loading, error, data } = useQuery(GET_ALL_TRANSACTIONS);
  
  if (loading) return <p className="text-center py-4">Chargement...</p>;
  if (error) return <p className="text-red-500 text-center py-4">Erreur : {error.message}</p>;
  
  if (!data?.allTransactions) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Historique des Transactions</h2>
        <p className="text-gray-500 text-center py-4">Aucune donnée disponible</p>
      </div>
    );
  }
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Historique des Transactions</h2>
      {data.allTransactions.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Aucune transaction enregistrée</p>
      ) : (
        <div className="space-y-4">
          {data.allTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-gray-800">
                    {transaction.type === 'DEPOT' ? 'Dépôt' : 'Retrait'}
                  </p>
                  <p className="text-sm text-gray-600">
                    Montant: <span className="font-medium">
                      {typeof transaction.montant === 'number' ? transaction.montant.toFixed(2) : transaction.montant}€
                    </span>
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    transaction.type === 'DEPOT'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {transaction.type}
                </span>
              </div>
              <p className="text-sm text-gray-500">
                Date: {transaction.date ? new Date(transaction.date).toLocaleString('fr-FR') : 'N/A'}
              </p>
              {transaction.compte && (
                <div className="mt-2 pt-2 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    Compte: <span className="font-medium">{transaction.compte.type}</span> - 
                    Solde: <span className="font-medium">
                      {typeof transaction.compte.solde === 'number' ? transaction.compte.solde.toFixed(2) : transaction.compte.solde}€
                    </span>
                  </p>
                  <p className="text-xs text-gray-400">ID: {transaction.compte.id}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionList;

