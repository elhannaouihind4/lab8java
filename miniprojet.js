
const genererId = items => (items.length ? Math.max(...items.map(i => i.id ?? 0)) + 1 : 1);

const ajouter = (items, item) => {
  const id = item.id ?? genererId(items);
  return [...items, { ...item, id }];
};

const maj = (items, id, patch) => items.map(i => (i.id === id ? { ...i, ...patch } : i));

const supprimer = (items, id) => items.filter(i => i.id !== id);

const lister = items => [...items].sort((a, b) => a.nom.localeCompare(b.nom));


const produits = [
  { id: 1, nom: "Chaise", cat: "Bureau", prix: 45.5, stock: 10 },
  { id: 2, nom: "Lampe", cat: "Éclairage", prix: 25.0, stock: 5 },
  { id: 3, nom: "Ordinateur", cat: "Informatique", prix: 899.99, stock: 2 }
];


let etat = [...produits];
console.log("État initial :", etat);

etat = ajouter(etat, { nom: "Tapis", cat: "Bureau", prix: 9.9, stock: 3 });
console.log("Après ajout du tapis :", lister(etat));

etat = maj(etat, 3, { stock: 12 });
console.log("Après mise à jour du stock de l'ordinateur :", lister(etat));

etat = supprimer(etat, 2);
console.log("Après suppression de la lampe :", lister(etat));


console.log("Original inchangé :", produits);
