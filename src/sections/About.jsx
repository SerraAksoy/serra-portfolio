import React, {useState} from 'react'
import Globe from "react-globe.gl";
import Button from "../components/Button.jsx";

const About = () => {
    const [hasCopied, setHasCopied] = useState(false);
    const handleCopy=() => {
        navigator.clipboard.writeText('aksoyserra158@gmail.com');
        setHasCopied(true);
        setTimeout (() => {
         setHasCopied(false)
        },2000)

    }
    return (
        <section className="c-space my-20" id="hakkimda">
            <div className="grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full">
                <div className="col-span-1 xl:row-span-3">
                    <div className="grid-container">
                        <img src="/assets/grid1.png" alt="grid-1"
                             className="w-full sm:h-[276px] h-fit object-contain "></img>
                        <p className="text-xl sm:text-xl font-bold text-white  animate-fadeIn">
                        <span
                            className="bg-gradient-to-r from-pink-400 via-blue-200 to-purple-300 bg-clip-text text-transparent animate-gradient">
                        Merhaba, Ben Serra
                        </span>
                        </p>
                        <p className="text-gray-300 text-sm sm:text-base max-w-md mx-auto animate-slideUp">Yeni mezun
                            bir
                            yazılımcı olarak kendimi geliştirmek için
                            çalışıyorum. Özellikle web development üzerinde fullstack bir developer olmak adına kendimi
                            eğitiyorum.</p>
                    </div>
                </div>
                <div className="col-span-1 xl:row-span-3">
                    <div className="grid-container">
                        <img src="/assets/grid2.png" alt="grid-2"
                             className="w-full sm:h-[276px] h-fit object-contain "></img>
                        <div>
                            <p className="text-xl sm:text-xl font-bold text-white mb-3 animate-fadeIn">
                            <span
                                className="bg-gradient-to-r from-pink-400 via-blue-200 to-purple-300 bg-clip-text text-transparent animate-gradient">
                             Kullandığım Teknolojiler
                            </span>
                            </p>
                            <p className="text-gray-300 text-sm sm:text-base max-w-md mx-auto animate-slideUp">
                                React, Next.js, TailwindCSS ve TypeScript ile modern, estetik ve performanslı
                                web uygulamaları geliştiriyorum.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-span-1 xl:row-span-4">
                    <div className="grid-container ">
                        <div className="rounded-3xl w-full sm:h-[326px] h-fit flex   justify-center items-center ">
                            <Globe
                                height={326}
                                width={326}
                                backgroundColor="rgba(0,0,0,0)"
                                backgroundImageOpacity={0.5}
                                showAtmosphere
                                showGraticules
                                globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                                labelsData={[{
                                    lat: 39, lng: 30,
                                    text: "I'm Here Hey!",
                                    color: 'white',
                                    size: 20,
                                }]}
                            />
                        </div>
                        <div>
                            <p className="text-xl sm:text-xl font-bold text-white mb-3 animate-fadeIn">
                            <span
                                className="bg-gradient-to-r from-pink-400 via-blue-200 to-purple-300 bg-clip-text text-transparent animate-gradient">
                             Dünyanın her yerinden bana ulaşabilirsin.
                            </span>
                            </p>
                            <p className="text-gray-300 text-sm sm:text-base max-w-md mx-auto animate-slideUp">
                                Şu anda ise Türkiye'nin her yerinde lokal olarak çalışabilirim.
                            </p>
                            <Button name="Benimle İletişime Geç" isBeam containerClass="w-full mt-10">
                            </Button>

                        </div>
                    </div>
                </div>

                <div className="xl:col-span-2 xl:row-span-3">
                    <div className="grid-container">
                        <img src="/assets/grid3.png" alt="grid-3"
                             className="w-full sm:h-[276px] h-fit object-contain "/>
                        <p className="text-xl sm:text-xl font-bold text-white mb-3 animate-fadeIn">
                            <span
                                className="bg-gradient-to-r from-pink-400 via-blue-200 to-purple-300 bg-clip-text text-transparent animate-gradient">
                                Bir Kadın, Bir Klavye, Bin Fikir
                            </span>
                        </p>
                        <p className="text-gray-300 text-sm sm:text-base max-w mx-auto animate-slideUp">
                            Teknolojide kadın olmak “zor” değil, sadece görünür olmak biraz daha fazla cesaret
                            istiyor.
                            Kod yazarken dünyayı değiştirmiyorum belki ama, kendi dünyamı şekillendiriyorum.
                            Her yeni proje, sınırları biraz daha genişletmek demek.
                        </p>
                    </div>
                </div>
                <div className="xl:col-span-1 xl:row-span-2">
                    <div className="grid-container">
                        <img
                            src="/assets/grid4.png"
                            alt="grid-4"
                            className="w-full md:h-[126px] sm:h-[276px] h-fit object-cover sm:object-top"
                        />
                        <div  className="space-y-2">
                            <p className="text-xl sm:text-xl font-bold text-white text-center  mb-3 animate-fadeIn">
                            <span
                                className="bg-gradient-to-r from-pink-400 via-blue-200 to-purple-300 bg-clip-text text-transparent animate-gradient">
                                İletişime Geç
                            </span>
                            </p>
                            <div className="copy-container" onClick={handleCopy}>
                                <img src={hasCopied ? '/assets/tick.svg' : '/assets/copy.svg'} alt="copy"/>
                                <p className="lg:text-2xl md:text-xl font-medium text-gray_gradient text-white">aksoyserra158@gmail.com</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}
export default About
