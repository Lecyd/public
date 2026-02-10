

# Gestion Ventes — Application de Caisse pour Restaurant

## Vue d'ensemble
Application de gestion de caisse complète pour un restaurant, avec 3 rôles (Caissière, Manager, Administrateur), un design moderne et épuré, et une gestion complète des ventes, stocks et dépenses.

---

## 1. Authentification & Rôles

- Page de connexion avec email et mot de passe
- 3 rôles : **Caissière**, **Manager**, **Administrateur**
- Redirection automatique vers l'interface correspondante après connexion
- Le Manager hérite des fonctionnalités de la Caissière
- Base de données Supabase avec table de rôles sécurisée

---

## 2. Interface Caissière

### 2.1 — Écran de Vente (Panier)
- Recherche et ajout de produits au panier (par catégorie ou recherche)
- Modification des quantités (+/-), suppression de lignes
- Affichage en temps réel : prix HT, TTC par produit, total TTC
- Saisie optionnelle de l'identifiant client
- Saisie de la somme reçue → calcul automatique de la monnaie à rendre
- **Validation** → génération du ticket de caisse (numéro de facture, détails produits, somme reçue/rendue)
- Impression du ticket via imprimante thermique (format 80mm)

### 2.2 — Ticket Avoir
- Si problème de monnaie, possibilité d'émettre un **ticket avoir**
- Le ticket avoir comporte : montant restant, date d'émission, ID client
- Lors d'une vente ultérieure, possibilité d'appliquer un avoir existant pour réduire le montant à payer

### 2.3 — Consultation des Ventes du Jour
- Liste des ventes effectuées dans la journée avec détails (numéro, montant, heure)

### 2.4 — Saisie de Stock Fournisseur
- Formulaire de saisie des stocks reçus (produit, quantité, fournisseur)
- Pièce jointe obligatoire : facture du fournisseur
- Le stock reste **en attente de validation** par le Manager

### 2.5 — Saisie des Dépenses
- Formulaire de saisie des dépenses journalières (libellé, montant, catégorie)
- Pièce jointe obligatoire : justificatif/facture

### 2.6 — Clôture de Journée
- Bouton **"Terminer la journée"**
- Génération automatique d'une feuille de journée : liste des ventes avec numéros et montants, total général de la journée
- Possibilité d'imprimer cette feuille

---

## 3. Interface Manager

- **Annulation de ventes** : peut annuler une vente enregistrée comportant des erreurs
- **Validation des stocks** : valide les stocks saisis par la caissière pour prise en compte effective
- **Saisie des dépenses** : même fonctionnalité que la caissière (avec justificatif obligatoire)
- **Mode caissière** : accès complet aux fonctionnalités de la caissière en cas d'indisponibilité

---

## 4. Interface Administrateur

### 4.1 — Tableau de Bord
- Statistiques de ventes (jour, semaine, mois)
- Chiffre d'affaires, nombre de ventes, produits les plus vendus
- Graphiques visuels (barres, courbes)

### 4.2 — Paramètres Système
- **Gestion des utilisateurs** : créer, réinitialiser mot de passe, désactiver, supprimer
- **Gestion des menus** : ajouter, modifier, supprimer des menus/catégories
- **Gestion des produits/boissons** : ajouter, modifier, supprimer (nom, prix HT, taux TVA, catégorie)
- **Gestion des catégories** : créer, modifier, supprimer
- **Suppression de factures** erronées
- **Paramètres du site/logiciel** : nom du restaurant, adresse, téléphone, logo, taux TVA par défaut, devise

---

## 5. Base de Données (Supabase / Lovable Cloud)

Tables principales :
- **Utilisateurs & Rôles** (authentification sécurisée)
- **Catégories** et **Produits** (avec prix HT, TVA)
- **Ventes** et **Lignes de vente** (détail des paniers)
- **Tickets avoir** (montant, client, statut utilisé/non utilisé)
- **Stocks** (entrées fournisseurs avec statut validation)
- **Dépenses** (avec pièces jointes)
- **Journées** (clôtures journalières)
- **Paramètres du site**

Stockage fichiers : bucket Supabase pour les factures fournisseurs et justificatifs de dépenses.

---

## 6. Design & Expérience

- Design **moderne et épuré** : fond clair, typographie lisible, couleurs neutres avec accents bleus
- Interface responsive mais optimisée pour tablette/PC (usage en caisse)
- Navigation par menu latéral selon le rôle
- Notifications toast pour les actions réussies/erreurs
- Impression thermique via l'API d'impression du navigateur avec formatage adapté

