export const Footer = () => {
  return (
    <footer className="mt-20 border-t border-gray-700 pt-10 pb-6 text-center">
      
      <h3 className="text-lg font-semibold text-white">
        Hermy Mar Salcedo
      </h3>

      <p className="text-gray-400 text-sm mt-2">
        Desarrolladora Full Stack
      </p>

      <div className="flex justify-center gap-6 mt-4">
        
        <a 
          href="https://linkedin.com/in/hermy-salcedo"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-purple-500 transition"
        >
          LinkedIn
        </a>

        <a 
          href="https://github.com/MARHE19"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-purple-500 transition"
        >
          GitHub
        </a>

      </div>

      <p className="text-gray-500 text-xs mt-6">
        © {new Date().getFullYear()} Todos los derechos reservados.
      </p>

    </footer>
  );
};