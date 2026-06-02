// App.tsx
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet,
  Platform,
  ActivityIndicator
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

import { db } from './src/config/firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  Timestamp 
} from 'firebase/firestore';

import { Task } from './src/types';
import { TaskItem } from './src/components/TaskItem';

export default function App() {
  // Estados del formulario
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [completada, setCompletada] = useState(false);
  const [fecha, setFecha] = useState(new Date());
  const [prioridad, setPrioridad] = useState(1);
  
  const [mostrarFecha, setMostrarFecha] = useState(false);
  const [tareaEditando, setTareaEditando] = useState<string | null>(null);
  const [tareas, setTareas] = useState<Task[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    cargarTareas();
  }, []);

  // READ
  const cargarTareas = async () => {
    setCargando(true);
    try {
      const snapshot = await getDocs(collection(db, 'tareas'));
      const listaTareas: Task[] = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          titulo: data.titulo,
          descripcion: data.descripcion,
          completada: data.completada,
          fecha: data.fecha.toDate(),
          prioridad: data.prioridad,
        };
      });
      setTareas(listaTareas);
    } catch (error) {
      console.log('Error al cargar:', error);
    } finally {
      setCargando(false);
    }
  };

  // CREATE / UPDATE
  const guardarTarea = async () => {
    if (!titulo.trim()) {
      alert('Escribe un título');
      return;
    }

    try {
      if (tareaEditando) {
        const tareaRef = doc(db, 'tareas', tareaEditando);
        await updateDoc(tareaRef, {
          titulo,
          descripcion,
          completada,
          fecha: Timestamp.fromDate(fecha),
          prioridad,
        });
        setTareaEditando(null);
      } else {
        await addDoc(collection(db, 'tareas'), {
          titulo,
          descripcion,
          completada,
          fecha: Timestamp.fromDate(fecha),
          prioridad,
        });
      }
      limpiarFormulario();
      cargarTareas();
    } catch (error) {
      console.log('Error al guardar:', error);
      alert('Hubo un error al guardar');
    }
  };

  // DELETE
  const eliminarTarea = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'tareas', id));
      cargarTareas();
    } catch (error) {
      console.log('Error al eliminar:', error);
    }
  };

  const editarTarea = (tarea: Task) => {
    setTareaEditando(tarea.id || null);
    setTitulo(tarea.titulo);
    setDescripcion(tarea.descripcion);
    setCompletada(tarea.completada);
    setFecha(tarea.fecha);
    setPrioridad(tarea.prioridad);
  };

  const limpiarFormulario = () => {
    setTitulo('');
    setDescripcion('');
    setCompletada(false);
    setFecha(new Date());
    setPrioridad(1);
    setTareaEditando(null);
  };

  return (
    <ScrollView style={styles.container}>
      
      <Text style={styles.header}>
        {tareaEditando ? '✏️ Editar Tarea' : '➕ Nueva Tarea'}
      </Text>

      {/* =========================================
          1. TEXTO CORTO (TextInput normal)
          ========================================= */}
      <Text style={styles.label}>📝 Título</Text>
      <TextInput
        style={styles.input}
        value={titulo}
        onChangeText={setTitulo}
        placeholder="Ej: Comprar leche"
      />

      {}
      <Text style={styles.label}>📄 Descripción</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={descripcion}
        onChangeText={setDescripcion}
        placeholder="Detalles de la tarea..."
        multiline
        numberOfLines={3}
      />

      {}
      <Text style={styles.label}>✅ Estado</Text>
      <TouchableOpacity 
        style={styles.checkboxRow}
        onPress={() => setCompletada(!completada)}
      >
        <View style={styles.checkboxBox}>
          {completada && <Text style={styles.checkMark}>✓</Text>}
        </View>
        <Text style={styles.checkboxLabel}>
          {completada ? 'Completada' : 'Pendiente'}
        </Text>
      </TouchableOpacity>

      {}
      <Text style={styles.label}>📅 Fecha límite</Text>
      <TouchableOpacity 
        style={styles.dateButton}
        onPress={() => setMostrarFecha(true)}
      >
        <Text style={styles.dateText}>{fecha.toLocaleDateString()}</Text>
      </TouchableOpacity>
      
      {mostrarFecha && (
        <DateTimePicker
          value={fecha}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, selectedDate) => {
            setMostrarFecha(false);
            if (selectedDate) setFecha(selectedDate);
          }}
        />
      )}

      {}
      <Text style={styles.label}>⭐ Prioridad</Text>
      <View style={styles.prioridadRow}>
        {[1, 2, 3, 4, 5].map((num) => (
          <TouchableOpacity
            key={num}
            style={[
              styles.prioridadBtn,
              prioridad === num && styles.prioridadBtnActivo
            ]}
            onPress={() => setPrioridad(num)}
          >
            <Text style={[
              styles.prioridadText,
              prioridad === num && styles.prioridadTextActivo
            ]}>
              {num}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* BOTONES DE ACCIÓN */}
      <TouchableOpacity style={styles.saveButton} onPress={guardarTarea}>
        <Text style={styles.saveButtonText}>
          {tareaEditando ? '💾 Actualizar' : '💾 Guardar'}
        </Text>
      </TouchableOpacity>

      {tareaEditando && (
        <TouchableOpacity style={styles.cancelButton} onPress={limpiarFormulario}>
          <Text style={styles.cancelButtonText}>❌ Cancelar edición</Text>
        </TouchableOpacity>
      )}

      {/* LISTA DE TAREAS */}
      <Text style={styles.header}>📋 Mis Tareas</Text>
      
      {cargando ? (
        <ActivityIndicator size="large" color="#2196F3" />
      ) : (
        tareas.map(tarea => (
          <TaskItem
            key={tarea.id}
            titulo={tarea.titulo}
            descripcion={tarea.descripcion}
            completada={tarea.completada}
            fecha={tarea.fecha}
            prioridad={tarea.prioridad}
            onEdit={() => editarTarea(tarea)}
            onDelete={() => eliminarTarea(tarea.id!)}
          />
        ))
      )}

      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 15,
    paddingTop: 50,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 20,
    color: '#333',
  },
  label: {
    fontSize: 16,
    marginTop: 12,
    marginBottom: 6,
    color: '#555',
    fontWeight: '600',
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  
  // Checkbox real (cuadrado)
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
  },
  checkboxBox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#4CAF50',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    backgroundColor: '#fff',
  },
  checkMark: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#333',
  },

  // Fecha
  dateButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
  },
  dateText: {
    fontSize: 16,
    color: '#333',
  },

  // Prioridad (botones 1-5)
  prioridadRow: {
    flexDirection: 'row',
    gap: 8,
  },
  prioridadBtn: {
    flex: 1,
    backgroundColor: '#e0e0e0',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  prioridadBtnActivo: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  prioridadText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
  },
  prioridadTextActivo: {
    color: 'white',
  },

  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 25,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#FF9800',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
  },
});