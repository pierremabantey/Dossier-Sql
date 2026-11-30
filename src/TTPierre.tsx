 interface Fichiers  {
    id:number;
    lastname :string;
    firstname:string; 
    course:string;
}
import { useState, useEffect } from "react";
import type {Students} from "./types/types"
import Txt from "./assets/fichier.txt";

import {StudentService} from "./services/StudentService"
export default function TTPierre() {
  
    const [students,setStudents] = useState<Students[]>([]);
 const [fichier,setFichier] = useState<Fichiers[]>([]);
    



const handleTxtFile = async () => {
  try {
    const response = await fetch(Txt);
    const content = await response.text();
    console.log(content)

    const lignes = content.split("\n");
    console.log(lignes)
    const tableauFichier: Fichiers[]=[];
    for (const ligne of lignes){
        if (ligne.trim()==="")continue;
        console.log(ligne.split(";"))
        const [id,firstname,lastname,course] = ligne.split(";");
        tableauFichier.push({id:id,
            firstname:firstname.trim(),
            lastname:lastname.trim(),
            course:course.trim(),
             });
             setFichier(tableauFichier);
    }
    
  } catch (error) {
    console.error("Erreur de lecture :", error);
  }
};

useEffect(()=>{
    
    const FetchData = async () =>{
    try{
        const response = await StudentService.list();
        setStudents(response);

    }catch{
        console.log("Erreur serveur lors de la récupération")
    }
};
    handleTxtFile();
    FetchData();
},[])
    return (
        <div>
            <input type="file" accept=".txt"/>     
          
            <table>
                
        <thead>

          <tr style={{ backgroundColor: "#f2f2f2" }}>

            <th style={{ padding: "8px" }}>ID</th>

            <th style={{ padding: "8px" }}>Prénom</th>

            <th style={{ padding: "8px" }}>Nom</th>

            <th style={{ padding: "8px" }}>Cours</th>
            <th style={{ padding: "8px" }}>Statut</th>

          </tr>

        </thead>
                <tbody>
                    {students.map(student => (
                        <tr key={student.id}>
                            <td style={{ padding: "8px" }}>{student.id}</td>
                            <td style={{ padding: "8px" }}>{student.firstname}</td>
                            <td style={{ padding: "8px" }}>{student.lastname}</td>
                            <td style={{ padding: "8px" }}>{student.course}</td>
                            <td style={{ padding: "8px" }}>{student.statut ? "inactif" : "actif"}</td>
                        </tr>
                    ))}
               
                    { fichier.map((fichier,index) => (
                        <tr key={index}>
                              <td style={{ padding: "8px" }}>{fichier.id}</td> 
                            <td style={{ padding: "8px" }}>{fichier.firstname}</td>
                            <td style={{ padding: "8px" }}>{fichier.lastname}</td>
                            <td style={{ padding: "8px" }}>{fichier.course}</td>
                        </tr>
                    ))}
                </tbody>
            </table>s
        </div>
    );
}


