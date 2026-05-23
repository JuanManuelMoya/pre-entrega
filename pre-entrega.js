console.log("Iniciando el programa...")
const url_API = "https://fakestoreapi.com"

// Capturamos los argumentos de la terminal
const argumentos = process.argv.slice(2)
const argumentos_validos = ["GET", "POST", "PUT", "DELETE"]

async function programa_principal(argumentos = []) {
    // CORRECCIÓN 1: Validación correcta usando .includes()
    if (!argumentos_validos.includes(argumentos[0])) {
        console.log("❌ Comando incorrecto. Método no válido.")
        return
    }

    switch(argumentos[0]){
        case "GET":
            // Consultar todos los productos
            if (!argumentos[1].includes("/") && argumentos[1] === "products"){
                try{
                    const response = await fetch(`${url_API}/products`, {
                        method: "GET"
                    })
                    if (response.status !== 200){
                        throw new Error("Falla en la solicitud")
                    }
                    const data = await response.json()
                    data.forEach(element => {
                        console.log(element)
                    });
                    break;
                }catch(error){
                    console.log("❌ Error:", error.message)
                    break
                }
            } 
            // Consultar un producto específico
            else if (argumentos[1].includes("/") && argumentos[1].includes("products")){
                let id_sin_separar = argumentos[1].split("/")
                try{
                    const id = parseInt(id_sin_separar[1])
                    if (isNaN(id)) throw new Error("ID no válido");

                    const response = await fetch(`${url_API}/products/${id}`,{
                        method: "GET"
                    })
                    if (response.status != 200){
                        throw new Error ("Error en la solicitud")
                    }
                    const data = await response.json()
                    console.log(data)
                    break;
                }catch(error){
                    console.log("❌ Error:", error.message)
                    break;
                }
            }else{
                console.log("❌ Comando incorrecto")
                break;
            }

        case "POST":
            // CORRECCIÓN 2: Validamos que al menos sea el recurso products y tenga datos
            if(argumentos[1] === "products" && argumentos.length >= 5){
                
                // CORRECCIÓN 3: Uso de Rest/Spread para capturar de forma segura
                const [ , , title, price, category] = argumentos
                
                try {
                    const response = await fetch(`${url_API}/products`,{
                        method : "POST",
                        headers: { 'Content-Type': 'application/json' },
                        // CORRECCIÓN 4: Nombres de propiedades en inglés para la API
                        body: JSON.stringify({
                            title, 
                            price: parseFloat(price),
                            category,
                            description: "Producto de prueba TechLab",
                            image: "https://i.pravatar.cc"
                        })
                    })

                    if(!response.ok){
                        throw new Error("Error en la solicitud del servidor")
                    }
                    const data = await response.json()
                    console.log("🚀 Producto creado con éxito:")
                    console.log(data)
                } catch (error) {
                    console.log("❌ Error al crear producto:", error.message)
                }
                break
            }else{
                console.log("❌ Solicitud incompleta o incorrecta. Uso: POST products <title> <price> <category>")
                break
            }

        case "DELETE":
            if(argumentos[1].includes("/") && argumentos[1].includes("products")){
                let id_sin_separar = argumentos[1].split("/")
                try{
                    const id = parseInt(id_sin_separar[1])
                    const response = await fetch(`${url_API}/products/${id}`,{
                        method: "DELETE"
                    })
                    if (!response.ok){
                        throw new Error ("Error en la solicitud")
                    }
                    const data = await response.json()
                    console.log("🗑️ Producto eliminado (Simulado):")
                    console.log(data)
                    break;
                }catch(error){
                    console.log("❌ Error:", error.message)
                    break;
                }
            }else{
                console.log("❌ Solicitud incorrecta para DELETE")
                break;
            }
    }
}

programa_principal(argumentos)