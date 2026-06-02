// src/components/TaskItem.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface Props {
  titulo: string;
  descripcion: string;
  completada: boolean;
  fecha: Date;
  prioridad: number;
  onEdit: () => void;
  onDelete: () => void;
}

export const TaskItem = ({ titulo, descripcion, completada, fecha, prioridad, onEdit, onDelete }: Props) => {
  return (
    <View style={styles.card}>
      {/* Título + checkbox visual */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>{titulo}</Text>
        {completada && (
          <View style={styles.badgeCompletada}>
            <Text style={styles.badgeText}>✓</Text>
          </View>
        )}
      </View>

      <Text style={styles.desc}>{descripcion}</Text>

      {/* Fila de info: fecha + prioridad */}
      <View style={styles.infoRow}>
        <Text style={styles.infoText}>📅 {fecha.toLocaleDateString()}</Text>
        <View style={styles.prioridadBadge}>
          <Text style={styles.prioridadBadgeText}>⭐ {prioridad}</Text>
        </View>
      </View>

      {/* Botones */}
      <View style={styles.buttons}>
        <TouchableOpacity style={styles.editBtn} onPress={onEdit}>
          <Text style={styles.btnText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteBtn} onPress={onDelete}>
          <Text style={styles.btnText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 15,
    margin: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  badgeCompletada: {
    backgroundColor: '#4CAF50',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  desc: {
    color: '#666',
    marginBottom: 10,
    fontSize: 14,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoText: {
    color: '#888',
    fontSize: 13,
  },
  prioridadBadge: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  prioridadBadgeText: {
    color: '#FF9800',
    fontWeight: 'bold',
    fontSize: 13,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  editBtn: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  deleteBtn: {
    backgroundColor: '#F44336',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});