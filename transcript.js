// Importamos la herramienta que sabe cómo leer videos de YouTube
const { YoutubeTranscript } = require('youtube-transcript');

// Esta es la función principal de nuestro "ayudante"
module.exports = async (req, res) => {
    // --- Configuración de Seguridad (CORS) ---
    // Esto es muy importante. Le da permiso a tu app en GitHub para que pueda hablar con este ayudante en Vercel.
    res.setHeader('Access-Control-Allow-Origin', '*'); // Permite cualquier origen
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Si el navegador solo está "preguntando" si tiene permiso, le decimos que sí y terminamos.
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    // --- Lógica Principal ---
    try {
        // 1. Leemos la URL del video que nos envió la Botonera
        const { videoUrl } = req.body;
        if (!videoUrl) {
            return res.status(400).json({ error: 'Falta la URL del video (videoUrl).' });
        }

        // 2. Usamos la herramienta para obtener la transcripción
        console.log(`Fetching transcript for: ${videoUrl}`);
        const transcript = await YoutubeTranscript.fetchTranscript(videoUrl);
        
        // 3. Si todo sale bien, le devolvemos la transcripción completa a la Botonera
        console.log('Transcript fetched successfully!');
        res.status(200).json({ transcript });

    } catch (error) {
        // 4. Si algo falla (ej: el video no tiene subtítulos), le avisamos a la Botonera
        console.error('Error fetching transcript:', error.message);
        res.status(500).json({ error: 'No se pudo obtener la transcripción. El video podría no tener subtítulos o ser privado.' });
    }
};
