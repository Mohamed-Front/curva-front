
import * as yup from 'yup'


export const contactSchema = yup.object({
  name: yup.string().required('الاسم مطلوب'),
  email: yup.string().email('صيغة الإيميل غير صحيحة').required('الإيميل مطلوب'),
  country_key: yup
    .string()
    .matches(/^\+\d+$/, 'مفتاح الدولة يجب أن يبدأ بـ "+" ويحتوي على أرقام فقط')
    .required('مفتاح الدولة مطلوب'),
  phone: yup.string().required('رقم الهاتف مطلوب'),

  message: yup.string().required('رسالتك مطلوبة')

})