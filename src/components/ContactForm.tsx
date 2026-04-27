import { useState } from "react";

interface FormFields {
    nombre: string;
    email: string;
    mensaje: string;
}

interface FormErrors {
    nombre?: string;
    email?: string;
    mensaje?: string;
}

function validate(fields: FormFields): FormErrors {
    const errors: FormErrors = {};

    if (fields.nombre.trim().length < 3) {
        errors.nombre = "El nombre debe tener al menos 3 caracteres.";
    } else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(fields.nombre)) {
        errors.nombre = "El nombre solo puede contener letras.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
        errors.email = "Ingresa un email válido.";

    if (fields.mensaje.trim().length < 10)
        errors.mensaje = "El mensaje debe tener al menos 10 caracteres.";

    return errors;
}

export function ContactForm() {
    const [fields, setFields] = useState<FormFields>({
        nombre: "",
        email: "",
        mensaje: "",
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [submitted, setSubmitted] = useState(false);

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = e.target;
        setFields((prev) => ({ ...prev, [name]: value }));

        // Limpiar error del campo al escribir
        setErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        const validationErrors = validate(fields);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        // ✅ Éxito
        setSubmitted(true);
        setFields({ nombre: "", email: "", mensaje: "" });
        setErrors({});
    }

    return (
        <section
            className="max-w-lg mx-auto px-6 py-10 bg-gray-800 border border-gray-700 rounded-2xl shadow-lg"
        >
            <h2 className="text-2xl font-bold text-white mb-6 text-center">¡Tu proyecto empieza aquí!</h2>

            {/* Mensaje de éxito */}
            {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 font-medium">
                    ¡Mensaje enviado correctamente!
                </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

                {/* Nombre */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-White">Nombre</label>
                    <input
                        type="text"
                        name="nombre"
                        value={fields.nombre}
                        onChange={handleChange}
                        placeholder="Tu nombre"
                        className={`border rounded-xl px-4 py-2.5 text-sm outline-none transition
              focus:ring-2 focus:ring-black
              ${errors.nombre ? "border-red-400 bg-red-50" : "border-gray-300"}`}
                    />
                    {errors.nombre && (
                        <p className="text-red-500 text-xs">{errors.nombre}</p>
                    )}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-White">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={fields.email}
                        onChange={handleChange}
                        placeholder="tu@email.com"
                        className={`border rounded-xl px-4 py-2.5 text-sm outline-none transition
              focus:ring-2 focus:ring-black
              ${errors.email ? "border-red-400 bg-red-50" : "border-gray-300"}`}
                    />
                    {errors.email && (
                        <p className="text-red-500 text-xs">{errors.email}</p>
                    )}
                </div>

                {/* Mensaje */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-White">Mensaje</label>
                    <textarea
                        name="mensaje"
                        value={fields.mensaje}
                        onChange={handleChange}
                        placeholder="Escribe tu mensaje..."
                        rows={4}
                        className={`border rounded-xl px-4 py-2.5 text-sm outline-none transition resize-none
              focus:ring-2 focus:ring-black
              ${errors.mensaje ? "border-red-400 bg-red-50" : "border-gray-300"}`}
                    />
                    {errors.mensaje && (
                        <p className="text-red-500 text-xs">{errors.mensaje}</p>
                    )}
                </div>

                <button
                    type="submit"
                    className="bg-gradient-to-r from-purple-600 to-purple-900 
                    text-white h-12 px-6 rounded-3xl 
                    hover:from-purple-500 hover:to-purple-800 
                    transition-all duration-300 shadow-md hover:shadow-lg 
                    cursor-pointer">
                        
                    Enviar mensaje
                </button>

            </form>
        </section>
    );
}