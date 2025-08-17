
import * as yup from 'yup';


const registerSchema = yup.object({

  password: yup
    .string()
    .min(6, 'كلمة المرور يجب أن تكون 6 حروف على الأقل')
    .required('كلمة المرور مطلوبة'),


  confirm_password: yup
    .string()
    .oneOf([yup.ref('password')], 'كلمتا المرور غير متطابقتين')
    .required('تأكيد كلمة المرور مطلوب'),


  phone_number: yup
    .string()
    .matches(/^\d+$/, 'رقم الهاتف يجب أن يحتوي على أرقام فقط')
    .min(6, 'رقم الهاتف قصير جدًا')
    .required('رقم الهاتف مطلوب'),


  country_key: yup
    .string()
    .matches(/^\+\d+$/, 'مفتاح الدولة يجب أن يبدأ بـ "+" ويحتوي على أرقام فقط')
    .required('مفتاح الدولة مطلوب'),

 
  date: yup
    .date()
    .typeError('صيغة التاريخ غير صحيحة')
    .required('التاريخ مطلوب'),


  email: yup
    .string()
    .email('صيغة البريد الإلكتروني غير صحيحة')
    .required('البريد الإلكتروني مطلوب'),

  
  firstName: yup
    .string()
    .min(2, 'الاسم الأول قصير جدًا')
    .required('الاسم الأول مطلوب'),

 
  lastName: yup
    .string()
    .min(2, 'اسم العائلة قصير جدًا')
    .required('اسم العائلة مطلوب'),
})


const loginSchema = yup.object({
  email: yup.string().email('صيغة الإيميل غير صحيحة').required('الإيميل مطلوب'),
  password: yup.string().min(6, 'كلمة المرور يجب أن تكون 6 حروف على الأقل').required('كلمة المرور مطلوبة')
})


const resetPasswordSchema = yup.object({
  password: yup
    .string()
    .min(6, 'كلمة المرور يجب أن تكون 6 حروف على الأقل')
    .required('كلمة المرور مطلوبة'),

  confirm_password: yup
    .string()
    .oneOf([yup.ref('password')], 'كلمتا المرور غير متطابقتين')
    .required('تأكيد كلمة المرور مطلوب'),
})


const forgetPasswordSchema = yup.object({
  email: yup.string().email('صيغة الإيميل غير صحيحة').required('الإيميل مطلوب'),
})



export { registerSchema, loginSchema, resetPasswordSchema, forgetPasswordSchema };