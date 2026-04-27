

export const Navbar = () => {
  return (
    <nav className="w-fit mx-auto">
        <ul className="flex flex-row justify-center gap-4 md:gap-6 text-sm sm:text-base md:text-lg">
            <li>
                <a className="hover:text-purple-500" href="#inicio">Inicio</a>
            </li>
            <li>
                <a className="hover:text-purple-500"  href="#proyectos">Proyectos</a>
            </li>
            <li>
                <a className="hover:text-purple-500" href="#form">Contacto</a>
            </li>
        </ul>
    </nav>
  )
}


