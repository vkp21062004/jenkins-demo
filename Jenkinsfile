pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo '📥 GitHub se code pull ho raha hai...'
                checkout scm
            }
        }

        stage('Build') {
            steps {
                echo '🔨 Dependencies install ho rahi hain...'
                bat 'npm install'
            }
        }

        stage('Test') {
            steps {
                echo '🧪 Tests chal rahe hain...'
                bat 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                echo '🚀 App start ho rahi hai...'
                bat 'start /B node app.js'
                echo '✅ App deploy ho gayi at http://localhost:3000'
            }
        }
    }

    post {
        success {
            echo '🎉 Pipeline complete! App chal rahi hai!'
        }
        failure {
            echo '❌ Kuch gadbad hui!'
        }
    }
}
