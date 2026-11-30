import { useState, useEffect } from "react";

interface Fichiers {
  id: number;
  matricule: string;
  lastname: string;
  firstname: string; 
  note: string;
  statut: string;
  formation: string;
}

export default function TTpierre2() {
  const [fichier, setFichier] = useState<Fichiers[]>([]); 
 const handleCSVFile = async () => {
      try {
        
        const response = await fetch("/fichier.csv");
        const content = await response.text();
        const lignes = content.split("\n");
        const tableauFichier: Fichiers[] = [];

        for (const ligne of lignes) {
          if (ligne.trim() === "") continue;

          
          const [id, matricule, lastname, firstname, formation, note, statut] = ligne.split(";");
       
          
          if (!id || id.trim().toLowerCase() === "id" || isNaN(Number(id))) {
            continue;
          }
          

          tableauFichier.push({  
            id: Number(id), 
            matricule: matricule?.trim() || "",
            lastname: lastname?.trim() || "",
            firstname: firstname?.trim() || "",
            formation: formation?.trim() || "", 
            note: note?.trim() || "",
            statut: statut?.trim() || ""
          });
        } 
        
        setFichier(tableauFichier);
        
      } catch (error) {
        console.error("Erreur de lecture :", error);
      }
    };
  useEffect(() => {
   
   
    handleCSVFile();
  }, []); 

  return (
    <div>
      <table >
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th style={{ padding: "8px" }}>ID</th>
            <th style={{ padding: "8px" }}>Matricule</th>
            <th style={{ padding: "8px" }}>Prénom</th>
            <th style={{ padding: "8px" }}>Nom</th>
            <th style={{ padding: "8px" }}>Formation</th>
            <th style={{ padding: "8px" }}>Note</th>
            <th style={{ padding: "8px" }}>Statut</th>
          </tr>
        </thead>
        <tbody>
          {fichier.map((item, index) => (
            <tr key={index}>
              <td style={{ padding: "8px" }}>{item.id}</td> 
              <td style={{ padding: "8px" }}>{item.matricule}</td> 
              <td style={{ padding: "8px" }}>{item.firstname}</td>
              <td style={{ padding: "8px" }}>{item.lastname}</td>
              <td style={{ padding: "8px" }}>{item.formation}</td> 
              <td style={{ padding: "8px" }}>{item.note}</td>
              <td style={{ padding: "8px" }}>{item.statut}</td> 
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
