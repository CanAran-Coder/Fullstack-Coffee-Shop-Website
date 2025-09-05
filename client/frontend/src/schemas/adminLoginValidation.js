import * as yup from "yup"


export const adminLoginSchema = yup.object().shape({
    username : yup.string().required("You must enter username"),
    password: yup.string().required("You must enter password")
})