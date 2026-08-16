# 🚀 K8s & AWS Hosted 3D Portfolio Website

![Build Status](https://img.shields.io/github/actions/workflow/status/helloatif/My-3D-Portfolio-Website/deploy.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-v1.35.1-82AD27?style=for-the-badge&logo=kubernetes&logoColor=white)
![Minikube](https://img.shields.io/badge/Minikube-Local_Cluster-82AD27?style=for-the-badge&logo=kubernetes&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Containerized-0db7ed?style=for-the-badge&logo=docker&logoColor=white)
![Terraform](https://img.shields.io/badge/Terraform-AWS_IaC-844FBA?style=for-the-badge&logo=terraform&logoColor=white)
![AWS EC2](https://img.shields.io/badge/AWS_EC2-Live-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-CI/CD-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)
[![Netlify Status](https://api.netlify.com/api/v1/badges/8bcdb1dc-254c-4b4e-89e7-fe11bca278fa/deploy-status)](https://app.netlify.com/projects/awshostingportfolio/deploys)
---

## 🌐 Live AWS Deployment

The 3D portfolio is live and automated on AWS EC2!

* 🔗 **Live Web Address:** `https://awshostingportfolio.netlify.app`
* 🐳 **Docker Hub Repository:** `atifimran/portfolio-website:v1`

> ⚠️ **Browser Notice for 3D Assets:** 
> Modern browsers restrict Web Crypto APIs (`crypto.subtle`) on plain HTTP IP addresses. If 3D assets stop loading on plain HTTP, enable `chrome://flags/#unsafely-treat-insecure-origin-as-secure` in Chrome for `http://54.226.146.118` to allow secure WebGL context rendering.

---

## 📋 Project Overview

A modern 3D interactive portfolio website built with React, Vite, Three.js, and GSAP. The project highlights an immersive landing experience, cloud-focused engineering profile, and a strong emphasis on backend architecture, DevOps workflows, and scalable application design.

### 👤 About Me

**Atif Imran**  
*Software Engineer • Cloud & DevOps Enthusiast*  
Final-year Computer Science student passionate about Software Engineering, Backend Development, Cloud, and DevOps. Experienced with Node.js, TypeScript, PostgreSQL, Docker, Kubernetes, CI/CD, AWS, and Terraform. Currently building TeamFlow, a production-style backend project focused on scalable architecture, security, caching, and monitoring.

---

## 🚀 Featured Projects & Highlights

* ☁️ **Cloud & DevOps Focus:** Strong interest in infrastructure automation, container orchestration, and deployment workflows using Docker, Kubernetes, Terraform, and AWS.
* 🐳 **Containerized Frontend Experience:** Optimized Vite + React portfolio setup with static asset serving and container-based local deployment.
* 🔄 **Modern Development Workflow:** Built around a clean React codebase, modular UI structure, and Vite-based frontend pipeline.
* ☸️ **Kubernetes & Local Deployment:** Local cluster support and service orchestration through Minikube and Kubernetes manifests (`k8s/`).
* 🤖 **One-Click Local Automation:** Quick local startup using `./start-portfolio.sh` for faster iteration and testing.

---

## 🛠️ Technology Stack

| Technology | Version / Tool | Purpose |
| :--- | :--- | :--- |
| **Ubuntu** | 22.04 / 24.04 LTS | Workstation Operating System (WSL2) & AWS EC2 Host |
| **Docker** | Latest | Containerization & Nginx Static Hosting |
| **AWS EC2** | Ubuntu 22.04 AMI | Cloud Host Instance |
| **Terraform** | AWS Provider ~> 5.0 | Infrastructure as Code (IaC) |
| **Kubernetes** | Minikube | Local Cluster Orchestration & Networking |
| **Frontend Framework** | React 18 + Vite | 3D Interactive Portfolio UI |
| **3D & Animation** | Three.js / R3F / GSAP | 3D Character Models & Smooth Scrolling |
| **GitHub Actions** | Latest | Automated CI/CD Pipeline & Deployment |

---

## 🔄 CI/CD Workflow Architecture

1. **Push Code:** Developer pushes updates to the `main` branch.
2. **Automated Build & Test:** GitHub Actions triggers, builds the Vite production application, and runs type checks.
3. **Docker Push:** Action packages the compiled assets into an Alpine-Nginx container and pushes it to Docker Hub (`atifimran/portfolio-website:v1`).
4. **EC2 Deployment:** GitHub Actions SSHs into the live EC2 instance, stops old containers, pulls the fresh image, and starts the container on Port 80.

---

## 🚀 Quick Start & Deployment Guide

### 1. Build and Push Docker Image (Manual)

```bash
# Build local Docker image
docker build -t portfolio-website:v1 .

# Tag and push to Docker Hub
docker tag portfolio-website:v1 atifimran/portfolio-website:v1
docker push atifimran/portfolio-website:v1

```

### 2. Deploy AWS Infrastructure with Terraform

```bash
cd terraform

# Initialize Terraform plugins
terraform init

# Apply infrastructure creation
terraform apply

```

### 3. Local Kubernetes (Minikube) Launch

```bash
# Apply Kubernetes deployment and service
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml

# Or use the 1-click script
./start-portfolio.sh

```

---

## 📁 Project Structure

```text
MY_3D_Portfolio/
├── 📂 .github/
│   └── 📂 workflows/
│       └── 📄 deploy.yml        # GitHub Actions CI/CD Pipeline
├── 📂 k8s/
│   ├── 📄 deployment.yaml       # Kubernetes Deployment & Replica Set
│   └── 📄 service.yaml          # Kubernetes NodePort Service
├── 📂 terraform/
│   ├── 📄 main.tf               # AWS Security Groups & EC2 Blueprint
│   ├── 📄 provider.tf           # HashiCorp AWS Provider setup
│   └── 📄 variables.tf          # Configurable region & instance variables
├── 📂 src/                      # 3D React Application Source Code
├── 📂 public/                   # Static 3D Models & Media
├── 📄 Dockerfile                # Multi-stage Docker Container Build
├── 📄 start-portfolio.sh        # Bash Shell Script for 1-Click Launch
└── 📄 README.md                 # Project Documentation

```

```

---

### Commands to Commit and Push the Updated README

Run these commands in your VS Code terminal to save and push your updated documentation:

```bash
git add README.md
git commit -m "docs: update README with fixed EC2 IP, v1 Docker image, and CI/CD workflow details"
git push origin main

```
