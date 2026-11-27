pipeline {
    agent any
    tools { nodejs 'node20' }
    triggers { pollSCM('* * * * *') }

    stages {
        stage('Clonar repositorio') {
            steps { checkout scm }
        }
        stage('Instalar dependencias') {
            steps { sh 'npm install' }
        }
        stage('Pruebas') {
            steps { sh 'npm test' }
        }
        stage('Construccion') {
            steps { sh 'npm run build' }
        }
        stage('Simulacion de despliegue') {
            steps { sh 'echo "Despliegue realizado correctamente en ambiente de pruebas"' }
        }
    }
}
