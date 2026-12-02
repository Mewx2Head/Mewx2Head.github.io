"""Change l'adresse du portfolio partout en une seule commande.

L'adresse, le dépôt et le profil GitHub actuels sont lus dans index.html.

Exemples :
    python3 scripts/domaine.py anesskhenichil.fr
    python3 scripts/domaine.py nouveau-nom.github.io --github nouveau-nom

- remplace l'ancienne adresse dans toutes les pages, le CV, le README, le plan du site ;
- met à jour le lien « code source » vers le dépôt GitHub ;
- avec --github, change aussi le lien vers le profil GitHub ;
- pour un nom de domaine personnel (pas en .github.io), crée le fichier CNAME ;
- régénère le tableau E5 (PDF et Excel) et les deux CV en PDF.
"""
import argparse
import os
import re
import subprocess
import sys

RACINE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

# Valeurs actuelles, lues dans la page d'accueil
_INDEX = open(os.path.join(RACINE, 'index.html'), encoding='utf-8').read()
ANCIEN_DOMAINE = re.search(r'<link rel="canonical" href="https://([^/"]+)/">', _INDEX).group(1)
ANCIEN_DEPOT = re.search(r'github\.com/[A-Za-z0-9-]+/[A-Za-z0-9._-]+', _INDEX).group(0)
ANCIEN_COMPTE = re.search(r'https://github\.com/([A-Za-z0-9-]+)"', _INDEX).group(1)
ANCIEN_PROFIL = 'github.com/' + ANCIEN_COMPTE
EXTENSIONS = ('.html', '.js', '.css', '.py', '.md', '.xml', '.txt', '.yml')
IGNORES = {'.git', 'node_modules', 'images'}


def fichiers():
    for dossier, sous, noms in os.walk(RACINE):
        sous[:] = [d for d in sous if d not in IGNORES]
        for nom in noms:
            if nom.endswith(EXTENSIONS) and nom != 'domaine.py':
                yield os.path.join(dossier, nom)


def main():
    p = argparse.ArgumentParser(description="Change l'adresse du portfolio.")
    p.add_argument('domaine', help='nouvelle adresse, ex. aness-khenichil.github.io ou anesskhenichil.fr')
    p.add_argument('--depot', help='dépôt GitHub au format proprietaire/nom (déduit pour une adresse en .github.io)')
    p.add_argument('--github', help='nouveau nom du profil GitHub, si le compte a été renommé')
    a = p.parse_args()

    domaine = a.domaine.strip().lower().removeprefix('https://').removeprefix('http://').strip('/')
    if not re.fullmatch(r'[a-z0-9-]+(\.[a-z0-9-]+)+', domaine):
        sys.exit(f'Adresse invalide : {domaine}')
    depot = a.depot
    if not depot and domaine.endswith('.github.io'):
        depot = f"{domaine.split('.')[0]}/{domaine}"

    remplacements = []
    if not depot and not domaine.endswith('.github.io'):
        depot = ANCIEN_DEPOT.removeprefix('github.com/')  # nom de domaine personnel : le dépôt ne change pas
    if domaine == ANCIEN_DOMAINE and not a.github:
        sys.exit(f'Le site utilise déjà https://{domaine}')
    if depot:
        remplacements.append((ANCIEN_DEPOT, f'github.com/{depot}'))
    if a.github:
        remplacements.append((ANCIEN_PROFIL + '"', f'github.com/{a.github}"'))
        remplacements.append((ANCIEN_PROFIL + '<', f'github.com/{a.github}<'))
        remplacements.append((f'<strong>GitHub</strong>{ANCIEN_COMPTE}', f'<strong>GitHub</strong>{a.github}'))
    remplacements.append((ANCIEN_DOMAINE, domaine))

    modifies = 0
    for f in fichiers():
        texte = open(f, encoding='utf-8').read()
        nouveau = texte
        for ancien, neuf in remplacements:
            nouveau = nouveau.replace(ancien, neuf)
        if nouveau != texte:
            open(f, 'w', encoding='utf-8').write(nouveau)
            modifies += 1
            print('modifié :', os.path.relpath(f, RACINE))

    if not domaine.endswith('.github.io'):
        open(os.path.join(RACINE, 'CNAME'), 'w').write(domaine + '\n')
        print('CNAME créé pour le nom de domaine personnel')

    subprocess.run([sys.executable, os.path.join(RACINE, 'scripts', 'tableau.py')], check=True)
    subprocess.run(['node', os.path.join(RACINE, 'scripts', 'build_pdf.js')], check=True)
    print(f'{modifies} fichiers mis à jour. Nouvelle adresse : https://{domaine}')


if __name__ == '__main__':
    main()
