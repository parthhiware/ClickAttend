import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';


export default function UpdateStudent() {
  return (
 <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
    <h2 className='mb-3 '>Update Student</h2>
    <div className="mb-3" >
         <TextField id="outlined-basic" label="Student Name" variant="outlined" />
    </div>
     <div className="mb-3"> 
        <TextField id="outlined-basic" label="PRN" variant="outlined" />
        </div>
      <div className="mb-3">
         <TextField id="outlined-basic" label="Student Department" variant="outlined" />
      </div>
       <div className="mb-3">
         <TextField id="outlined-basic" label="Student Subject" variant="outlined" />                   
         </div>
        <div className="mb-3">
             <TextField id="outlined-basic" label="Student Email" variant="outlined" />
             </div>
         <div className="mb-4" >
             <TextField id="outlined-basic" label="Student password" variant="outlined" />
             </div>

        <div className="d-flex justify-content-center">
         <Button variant="contained">Update Student</Button>
        </div>

  </div>

  
  );
}