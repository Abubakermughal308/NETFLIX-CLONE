export const checkValidateData = (name ,email, password)=>{
 const isValidemailPattern =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidpasswordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,16}$/.test(password);
 if (name !== undefined) {
 const isValidnamePattern = /^[a-zA-Z\s'-]+$/.test(name)
  if(!isValidnamePattern) return "Name is not valid";


}    

 if(!isValidemailPattern) return "Email is not valid";
 if(!isValidpasswordPattern) return "Password is not valid";

 return true;
}