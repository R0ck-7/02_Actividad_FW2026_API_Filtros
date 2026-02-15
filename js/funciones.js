const { createApp } = Vue;

const app = createApp({
    data() {
        return {
            personajes: [],
            cargando: true,
            modalVisible: false,
            personajeSeleccionado: {}
        }
    },
    computed: {
        personajesPorRaza() {
            // Si no hay personajes, devolvemos un objeto vacío
            if (!this.personajes.length) return {};
            
            const razas = {};
            
            // Agrupar personajes por raza
            this.personajes.forEach(personaje => {
                // Usamos 'Desconocida' si no hay raza
                const raza = personaje.race || 'Desconocida';
                if (!razas[raza]) {
                    razas[raza] = [];
                }
                razas[raza].push(personaje);
            });
            
            // Ordenar alfabéticamente las razas para mejor presentación
            const razasOrdenadas = {};
            Object.keys(razas).sort().forEach(key => {
                razasOrdenadas[key] = razas[key];
            });
            
            return razasOrdenadas;
        }
    },
    methods: {
        async obtenerPersonajes() {
            try {
                const respuesta = await fetch('https://dragonball-api.com/api/characters?limit=10');
                const datos = await respuesta.json();
                
                // Verificar la estructura de la respuesta
                if (datos.items) {
                    // Si la API devuelve { items: [...] }
                    this.personajes = datos.items;
                } else if (Array.isArray(datos)) {
                    // Si la API devuelve directamente un array
                    this.personajes = datos;
                } else {
                    console.error('Estructura de datos no esperada:', datos);
                    this.personajes = [];
                }
                
                this.cargando = false;
            } catch (error) {
                console.error('Error al obtener personajes:', error);
                this.cargando = false;
                // Mostrar mensaje de error al usuario
                alert('Error al cargar los personajes. Por favor, recarga la página.');
            }
        },
        verDetalle(personaje) {
            this.personajeSeleccionado = personaje;
            this.modalVisible = true;
        },
        cerrarModal() {
            this.modalVisible = false;
            // Pequeño retraso para limpiar la selección después de la animación de cierre
            setTimeout(() => {
                this.personajeSeleccionado = {};
            }, 200);
        }
    },
    mounted() {
        this.obtenerPersonajes();
    }
});

app.mount("#contenedor");