

import { Button } from "./button"

export const Hero = () => {
    return (
        <section className="flex flex-col md:flex-row items-center justify-between gap-8 py-10">
            <div className="w-full md:w-1/2 text-left">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                    Hermy Mar Salcedo
                </h1>
                <p className="mt-2 text-lg sm:text-xl md:text-2xl text-purple-500">
                    Desarolladora Full Stack
                </p>
                <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-600">
                    Como desarrolladora web freelance, mi objetivo es crear sitios y aplicaciones funcionales y atractivas: diseñando interfaces modernas, intuitivas y responsivas que mejoren la experiencia del usuario, y desarrollando soluciones eficientes que se adapten a las necesidades de cada cliente.
                </p>
                <Button
                    text="Contacto"
                    styles="mt-6"
                    onClick={() => {
                        document.getElementById("form")?.scrollIntoView({
                            behavior: "smooth",
                        });
                    }}
                />

            </div>

            <div>
                <img src="/public/images/gril-dev.svg" alt="Girl Dev" />

            </div>

        </section>
    )
}


