import * as yup from "yup"

const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{5,}$/


const registerValidation = yup.object().shape({
    email:yup.string().email("It is not like email format.").required("You must enter your email."),
    password:yup.string().min(5,"Password must contain 5 character at least.").matches(regex,{message:"Your password must contains 1 upper , 1 lower character and 1 number."}).required("You must enter your password for registration."),
    confirmPassword:yup.string().required("You must confirm your password.").oneOf([yup.ref("password")],"Passwords do not match.")

})

export default registerValidation;