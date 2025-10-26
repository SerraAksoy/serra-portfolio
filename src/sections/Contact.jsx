import {useRef, useState} from "react";
import emailjs from '@emailjs/browser';
const Contact = () => {
    const formRef = useRef();
    const[loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        name: '',
        email: '',
        message:''
    });
    const handleChange=({target:{name,value}})=>{setForm({...form, [name]:value});}
    const handleSubmit= async (e)=>{
        e.preventDefault();
        setLoading(true);

        try {
           await emailjs.send(
                'service_f87fvvi',
                'template_fkkpfto',
                {
                    form_name: form.name,
                    to_name:'Serra',
                    from_email:form.email,
                    to_email:'aksoyserra158@gmail.com',
                    message:form.message
                },
               'w3QgnvnK_eeXYBRKt')
            setLoading(false);
           alert("Mesajınız iletildi.")

            setForm({
                name:'',
                email:'',
                message:''
            });
        }catch(error){
            setLoading(false);
            console.log(error);
            alert('Bir sıkıntı var..')
        }

    }
    return (
        <section className="c-space my-16">
            <div className="relative min-h-screen flex items-center justify-center flex-col ">
                <img src="/assets/terminal.png" alt="terminal background" className="absolute inset-0 min-h-screen"/>
                <div className="contact-container">
                    <h3 className="head-text mt-16">Projeni birlikte canlandıralım</h3>
                    <p className="text-md text-white-600 mt-2">Yeni bir web sitesi tasarlamak, mevcut projenizi daha
                        güçlü hale getirmek veya tamamen özgün bir fikirle dijital dünyada yerinizi almak istiyorsanız,
                        birlikte çalışabiliriz. Her projenin bir hikayesi olduğuna inanıyorum ve bu hikayeyi
                        doğru teknoloji, modern tasarım ve güçlü bir altyapıyla anlatmak için buradayım. </p>
                    <form ref={formRef} onSubmit={handleSubmit} className="mt-10 flex flex-col space-y-7 w-full max-w-lg mx-auto">
                        <label className='space-y-1'>
                            <span className="field-label">
                                İsim-Soyisim
                            </span>
                            <input
                                type='text'
                                name='name'
                                value={form.name}
                                onChange={handleChange}
                                required
                                className="field-input"
                                placeholder="John Doe"/>
                        </label>
                        <label className='space-y-1'>
                            <span className="field-label">
                                Email
                            </span>
                            <input
                                type='email'
                                name='email'
                                value={form.email}
                                onChange={handleChange}
                                required
                                className="field-input"
                                placeholder="johndoe@gmail.com"/>
                        </label>
                        <label className='space-y-1'>
                            <span className="field-label">
                                Mesajın
                            </span>
                            <textarea
                                name='message'
                                value={form.message}
                                onChange={handleChange}
                                required
                                rows={5}
                                className="field-input"
                                placeholder="Merhaba, sizinle şu konuda...."/>
                        </label>
                        <button
                            type="submit"
                            disabled={loading}
                            className={`relative overflow-hidden rounded-xl px-8 py-3 font-semibold ${loading ? 'bg-gray-600 cursor-not-allowed' : 'bg-gradient-to-r from-pink-500 via-blue-300 to-purple-500 hover:scale-105'}
                                text-white shadow-lg transition-all duration-300 ease-out`}>
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                  {loading ? 'Gönderiliyor...' : 'Mesajı Gönder'}
                                    <img
                                        src="/assets/arrow-up.png"
                                        alt="arrow-up"
                                        className={`w-4 h-4 transition-transform duration-300 ${loading ? 'opacity-50' : 'group-hover:-translate-y-1'}`}
                                    />
                                </span>
                            <span
                                className="absolute inset-0 bg-gradient-to-r from-pink-400 via-blue-200 to-purple-300 opacity-0 hover:opacity-30 transition-opacity duration-500 blur-lg"
                            />
                        </button>
                    </form>

                </div>
            </div>
        </section>
    )
}
export default Contact
