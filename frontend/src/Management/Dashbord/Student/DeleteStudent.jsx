import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

export default function DeleteStudent(){
    return(
        <div  className="d-flex flex-column align-items-center justify-content-center min-vh-100">
             <h2 className='mb-3 '>Delete Student</h2>
              <div className="mb-3"> 
                     <TextField id="outlined-basic" label="PRN" variant="outlined" />
                     </div>

         <div>
         <Button variant="contained">Delete Student</Button>
        </div>
        </div>
    )
}