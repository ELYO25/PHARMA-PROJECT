# Architecture CYP-Match

## 1. Schéma de Base de Données (SQL)

Pour une mise en production, nous suggérons un schéma relationnel normalisé pour gérer les médicaments et leurs interactions multiples.

```sql
-- Table des médicaments
CREATE TABLE drugs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL UNIQUE
);

-- Enumération des Cytochromes
CREATE TYPE cyp_type AS ENUM ('1A2', '2B6', '2C8', '2C9', '2C19', '2D6', '2E1', '3A4/5', 'Pgp');

-- Enumération des Rôles
CREATE TYPE interaction_role AS ENUM ('substrate', 'inhibitor', 'inducer');

-- Enumération de la Force
CREATE TYPE interaction_strength AS ENUM ('major', 'minor', 'strong', 'moderate');

-- Table des profils métaboliques (Interactions)
CREATE TABLE metabolic_profiles (
    id SERIAL PRIMARY KEY,
    drug_id UUID REFERENCES drugs(id) ON DELETE CASCADE,
    cyp_name cyp_type NOT NULL,
    role interaction_role NOT NULL,
    strength interaction_strength NOT NULL,
    has_active_metabolite BOOLEAN DEFAULT FALSE,
    UNIQUE(drug_id, cyp_name, role)
);
```

## 2. Logique d'analyse (Pseudo-code / Python)

Voici comment la logique de détection est implémentée dans le moteur :

```python
def analyze_interaction(drug_a, drug_b):
    alerts = []
    
    # On compare les substrats de A avec les inhibiteurs/inducteurs de B
    # Puis inversement (Substrats de B avec inhibiteurs/inducteurs de A)
    for target, factor in [(drug_a, drug_b), (drug_b, drug_a)]:
        for sub in target.interactions(role="substrate"):
            # Détection Inhibition
            for inh in factor.interactions(role="inhibitor", cyp=sub.cyp):
                severity = "HIGH" if sub.strength == "major" and inh.strength == "strong" else "MODERATE"
                message = f"{factor.name} ralentit le métabolisme de {target.name} via {sub.cyp}."
                if sub.has_active_metabolite:
                    message = f"{factor.name} empêche l'activation de {target.name} (Prodrogue)."
                alerts.append({"cyp": sub.cyp, "severity": severity, "message": message})
            
            # Détection Induction
            for ind in factor.interactions(role="inducer", cyp=sub.cyp):
                # ... logique similaire pour l'induction
                pass
                
    return alerts
```

## 3. Limites du modèle (Disclaimer)

- **Pharmacodynamie :** Le moteur ne gère pas les interactions synergiques ou antagonistes (ex: deux médicaments qui allongent le QT).
- **Dosage :** L'interaction dépend souvent de la dose d'inhibiteur, ce que le modèle binaire (présence/absence) ne capture pas parfaitement sans données cliniques quantitatives.
