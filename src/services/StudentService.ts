import axios from "axios"; 
import type { Students } from "../types/types";


interface recuperation {
    list:()=>Promise<Students[]>
}
 const API_URL = 'http://localhost:3002';

 export const StudentService:recuperation={
    list:async ()=>{
        const response = await axios.get<Students[]>(API_URL+'/Students');
return response.data;
    }

 }