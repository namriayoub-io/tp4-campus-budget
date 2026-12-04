import  { useState } from 'react';
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from 'react-native';

// 1. Types
type Categorie = 'Cours' | 'Transport' | 'Vie';

type Depense = {
  id: number;
  libelle: string;
  montant: number;
  categorie: Categorie;
  validee: boolean;
};

// 2. Donnees initiales
const donneesInitiales: Depense[] = [
  { id: 1, libelle: 'Cahier', montant: 35, categorie: 'Cours', validee: true },
  { id: 2, libelle: 'Transport', montant: 20, categorie: 'Transport', validee: false },
  { id: 3, libelle: 'Livre', montant: 120, categorie: 'Cours', validee: true },
  { id: 4, libelle: 'Cafe', montant: 15, categorie: 'Vie', validee: false },
];

export default function App() {

  // 3. States
  const [depenses, setDepenses] = useState<Depense[]>(donneesInitiales);
  const [libelle, setLibelle] = useState('');
  const [montant, setMontant] = useState('');
  const [categorie, setCategorie] = useState<Categorie>('Cours');
  const [erreur, setErreur] = useState('');
  const [filtre, setFiltre] = useState('Toutes');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [nextId, setNextId] = useState(5);

  // 4. Statistiques
  const total = depenses.reduce((s, d) => s + d.montant, 0);

  const totalValide = depenses.filter(d => d.validee).reduce((s, d) => s + d.montant, 0);

  const totalAttente = depenses.filter(d => !d.validee).reduce((s, d) => s + d.montant, 0);
  
  const BUDGET = 200;
  const reste = BUDGET - total;

  // 5. Filtre
  const depensesFiltrees = depenses.filter(d => filtre === 'Toutes' || !d.validee);

  // 6. Reinitialiser le formulaire
  const reinitialiser = () => {
    setLibelle('');
    setMontant('');
    setCategorie('Cours');
    setEditingId(null);
    setErreur('');
  };

  // 7. Ajouter ou modifier
  const enregistrer = () => {

    const nom = libelle.trim();
    const valeur = montant.trim();

    if (nom === '') {
      setErreur('Le libelle est obligatoire.');
      return;
    }

    if (!/^\d+([.,]\d{1,2})?$/.test(valeur)) {
      setErreur('Montant invalide. Maximum 2 decimales.');
      return;
    }

    const nombre = Number(valeur.replace(',', '.'));

    if (nombre <= 0) {
      setErreur('Le montant doit etre superieur a zero.');
      return;
    }

    if (editingId !== null) {

      setDepenses(prev => prev.map(d => d.id === editingId ? { ...d, libelle: nom, montant: nombre, categorie: categorie } : d));

    } else {

      const nouvelleDepense: Depense = {
        id: nextId,
        libelle: nom,
        montant: nombre,
        categorie: categorie,
        validee: false,
      };

      setDepenses(prev => [...prev, nouvelleDepense]);
      setNextId(nextId + 1);
    }

    reinitialiser();
  };

  // 8. Changer le statut
  const changerStatut = (id: number) => {
    setDepenses(prev => prev.map(d => d.id === id ? { ...d, validee: !d.validee } : d));
  };

  // 9. Supprimer
  const supprimer = (id: number) => {
    setDepenses(prev => prev.filter(d => d.id !== id));

    if (editingId === id) {
      reinitialiser();
    }
  };

  // 10. Modifier
  const modifier = (d: Depense) => {
    setLibelle(d.libelle);
    setMontant(String(d.montant));
    setCategorie(d.categorie);
    setEditingId(d.id);
    setErreur('');
  };

  // 11. Afficher une depense
  const afficherDepense = ({ item }: { item: Depense }) => {

    return (
      <View style={styles.card}>

        <Text style={styles.nom}>{item.libelle}</Text>

        <Text>{item.montant} MAD</Text>

        <Text>Categorie : {item.categorie}</Text>

        <Text style={item.validee ? styles.validee : styles.attente}>{item.validee ? 'Validee' : 'En attente'}</Text>

        <View style={styles.actions}>

          <Pressable style={styles.btnValider} onPress={() => changerStatut(item.id)}>
            <Text style={styles.btnText}>{item.validee ? 'Annuler' : 'Valider'}</Text>
          </Pressable>

          <Pressable style={styles.btnModifier} onPress={() => modifier(item)}>
            <Text style={styles.btnText}>Modifier</Text>
          </Pressable>

          <Pressable style={styles.btnSupprimer} onPress={() => supprimer(item.id)}>
            <Text style={styles.btnText}>Supprimer</Text>
          </Pressable>

        </View>

      </View>
    );
  };

  // 12. Interface
  return (

    <View style={styles.container}>
      <Text style={styles.titre}>CampusBudget</Text>
      <Text style={styles.sousTitre}>Mes depenses etudiantes</Text>
      <View style={styles.stats}>
        <Text>Nombre de depenses : {depenses.length}</Text>
        <Text>Total : {total} MAD</Text>
        <Text>Valide : {totalValide} MAD</Text>
        <Text>En attente : {totalAttente} MAD</Text>
        <Text style={reste >= 0 ? styles.validee : styles.attente}>
          {reste >= 0 ? `Budget restant : ${reste} MAD` : `Budget depasse de ${-reste} MAD`}
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.formTitre}>{editingId !== null ? 'Modifier une depense' : 'Nouvelle depense'}</Text>
        <TextInput style={styles.input} placeholder="Libelle" value={libelle} onChangeText={setLibelle}/>
        <TextInput style={styles.input} placeholder="Montant" value={montant} onChangeText={setMontant} keyboardType="decimal-pad"/>
        <Text>Choisir une categorie :</Text>

        <View style={styles.actions}>
          {(['Cours', 'Transport', 'Vie'] as Categorie[]).map(cat => (
            <Pressable key={cat} style={categorie === cat ? styles.categorieActive : styles.categorie} onPress={() => setCategorie(cat)}><Text>{cat}</Text></Pressable>
          ))}
        </View>
        {erreur !== '' && <Text style={styles.erreur}>{erreur}</Text>}
        <Pressable style={styles.btnAjouter} onPress={enregistrer}>
          <Text style={styles.btnText}>{editingId !== null ? 'Enregistrer' : 'Ajouter'}</Text>
        </Pressable>
        {editingId !== null && (
          <Pressable style={styles.btnAnnuler} onPress={reinitialiser}>
            <Text style={styles.btnText}>Annuler</Text>
          </Pressable>
        )}
      </View>
      <View style={styles.actions}>
        <Pressable style={styles.btnFiltre} onPress={() => setFiltre('Toutes')}>
          <Text style={styles.btnText}>Toutes</Text>
        </Pressable>
        <Pressable style={styles.btnFiltre} onPress={() => setFiltre('En attente')}>
          <Text style={styles.btnText}>En attente</Text>
        </Pressable>
      </View>
      <FlatList
        data={depensesFiltrees}
        keyExtractor={item => String(item.id)}
        renderItem={afficherDepense}
        ListEmptyComponent={<Text style={styles.erreur}>Aucune depense.</Text>}
      />

    </View>
  );
}

// 13. Styles
const styles = StyleSheet.create({

  container: {flex: 1,backgroundColor: '#F1F5FC',padding: 15,paddingTop: 45,},

  titre: {fontSize: 30,fontWeight: 'bold',color: '#073B82',textAlign: 'center',},

  sousTitre: {textAlign: 'center',marginBottom: 12,color:'grey',fontWeight: 'bold'},

  stats: {backgroundColor: 'white',padding: 12,borderRadius: 10,marginBottom: 12,gap: 5,},

  form: {backgroundColor: 'white',padding: 12,borderRadius: 10,marginBottom: 12,gap: 8,},

  formTitre: {fontSize: 18,fontWeight: 'bold',color: '#073B82',},

  input: {borderWidth: 1,borderColor: '#CBD5E1',borderRadius: 7,padding: 10,fontWeight: 'bold'},

  actions: {flexDirection: 'row',justifyContent: 'space-between',gap: 5,marginVertical: 5,},

  categorie: {flex: 1,backgroundColor: '#E2E8F0', padding: 9, alignItems: 'center',borderRadius: 7,},

  categorieActive: {flex: 1,backgroundColor: '#93C5FD',padding: 9,alignItems: 'center',borderRadius: 7,},

  btnAjouter: {backgroundColor: '#073B82',padding: 12, alignItems: 'center',borderRadius: 7, },

  btnAnnuler: {backgroundColor: '#64748B', padding: 10, alignItems: 'center', borderRadius: 7,},

  btnFiltre: {flex: 1,backgroundColor: '#073B82', padding: 10,alignItems: 'center',borderRadius: 7,},

  card: {backgroundColor: 'white',padding: 12,borderRadius: 10,marginBottom: 10,gap: 6,},

  nom: {fontSize: 17,fontWeight: 'bold',color: '#073B82',},

  validee: {color: 'green',fontWeight: 'bold',},

  attente: {color: '#D97706',fontWeight: 'bold',},

  erreur: { color: '#d30404b0',textAlign:'center',marginTop:15,fontSize:17,fontWeight:'bold'},

  btnValider: {flex: 1,backgroundColor: '#00ac1a9e',padding: 8,alignItems: 'center',borderRadius: 5,},

  btnModifier: {flex: 1, backgroundColor: '#2564eb8b',padding: 8,alignItems: 'center',borderRadius: 5,},

  btnSupprimer: {flex: 1,backgroundColor: '#cd090990',padding: 8,alignItems: 'center',borderRadius: 5,},

  btnText: {color: 'white',fontWeight: 'bold',fontSize: 12,},

});
