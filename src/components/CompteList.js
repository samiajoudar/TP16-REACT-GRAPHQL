import React from "react";
import { useQuery } from "@apollo/client";
import { GET_ALL_COMPTES } from "../graphql/queries";

const CompteList = () => {
  const { loading, error, data } = useQuery(GET_ALL_COMPTES);
  
  if (loading) return <p className="text-center py-4">Chargement...</p>;
  if (error) return <p className="text-red-500 text-center py-4">Erreur : {error.message}</p>;
  
  if (!data?.allComptes) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Liste des Comptes</h2>
        <p className="text-gray-500 text-center py-4">Aucune donnée disponible</p>
      </div>
    );
  }
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Liste des Comptes</h2>
      {data.allComptes.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Aucun compte enregistré</p>
      ) : (
        <div className="space-y-4">
          {data.allComptes.map((compte) => (
            <div
              key={compte.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-gray-800">
                    Compte {compte.type}
                  </p>
                  <p className="text-lg font-bold text-blue-600">
                    {typeof compte.solde === 'number' ? compte.solde.toFixed(2) : compte.solde}€
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  {compte.type}
                </span>
              </div>
              <p className="text-sm text-gray-500">
                Date de création: {compte.dateCreation ? new Date(compte.dateCreation).toLocaleDateString('fr-FR') : 'N/A'}
              </p>
              <p className="text-xs text-gray-400 mt-1">ID: {compte.id}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompteList;

