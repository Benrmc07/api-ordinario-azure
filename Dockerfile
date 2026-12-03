# Imagen base oficial de Node.js (versión LTS, variante ligera Alpine)
FROM node:22-alpine

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Copiamos primero las dependencias para aprovechar la caché de capas
COPY package*.json ./
RUN npm install --omit=dev

# Copiamos el resto del código
COPY . .

# Puerto en el que escucha la API
ENV PORT=8080
EXPOSE 8080

# Comando de arranque
CMD ["node", "index.js"]
