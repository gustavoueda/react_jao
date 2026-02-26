import { Entypo, FontAwesome, MaterialIcons } from "@expo/vector-icons";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const SKILLS = [
  "Organização",
  "Eficiência",
  "Comunicação",
  "Trabalho em equipe",
  "Resolução de problemas",
  "Proatividade",
];

export default function Index() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      <View style={styles.bannerWrapper}>
        <Image
          source={require("../assets/images/thumb.jpg")}
          style={styles.banner}
          resizeMode="cover"
        />
        <View style={styles.bannerOverlay} />
      </View>

      <View style={styles.avatarRow}>
        <Image
          source={require("../assets/images/profile_img.jpeg")}
          style={styles.avatar}
        />
        <TouchableOpacity style={styles.followButton}>
          <Text style={styles.followText}>+ Seguir</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.name}>Gustavo Andrade</Text>
        <Text style={styles.username}>@avenorte</Text>
        <Text style={styles.bio}>
          Profissional focado em resultados, com forte capacidade analítica e
          senso de prioridade. Apaixonado por processos eficientes e soluções
          que fazem a diferença.
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Experiência</Text>

        <View style={styles.jobEntry}>
          <View style={styles.jobDot} />
          <View style={styles.jobContent}>
            <Text style={styles.jobRole}>Analista de Projetos</Text>
            <Text style={styles.jobCompany}>Empresa XYZ · 2022 — Atual</Text>
            <Text style={styles.jobDesc}>
              Gestão de projetos multidisciplinares, acompanhamento de métricas
              e coordenação de equipes.
            </Text>
          </View>
        </View>

        <View style={styles.jobEntry}>
          <View style={styles.jobDot} />
          <View style={styles.jobContent}>
            <Text style={styles.jobRole}>Assistente Operacional</Text>
            <Text style={styles.jobCompany}>Empresa ABC · 2020 — 2022</Text>
            <Text style={styles.jobDesc}>
              Suporte a operações internas, organização de processos e relatórios
              de desempenho.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Habilidades</Text>
        <View style={styles.skillsGrid}>
          {SKILLS.map((skill) => (
            <View key={skill} style={styles.skillTag}>
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contato</Text>

        <TouchableOpacity style={styles.contactRow}>
          <View style={[styles.contactIcon, { backgroundColor: "#1e3a5f" }]}>
            <MaterialIcons name="email" size={18} color="#60a5fa" />
          </View>
          <View>
            <Text style={styles.contactLabel}>E-mail</Text>
            <Text style={styles.contactValue}>gustavoandrad3@gmail.com</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactRow}>
          <View style={[styles.contactIcon, { backgroundColor: "#0a2540" }]}>
            <FontAwesome name="linkedin" size={18} color="#38bdf8" />
          </View>
          <View>
            <Text style={styles.contactLabel}>LinkedIn</Text>
            <Text style={styles.contactValue}>in/Gustavo-Andrade</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactRow}>
          <View style={[styles.contactIcon, { backgroundColor: "#3b1535" }]}>
            <Entypo name="instagram" size={18} color="#f472b6" />
          </View>
          <View>
            <Text style={styles.contactLabel}>Instagram</Text>
            <Text style={styles.contactValue}>@guss_ueda</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0f1e",
  },

  bannerWrapper: {
    position: "relative",
  },
  banner: {
    width: "100%",
    height: 190,
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(10, 15, 30, 0.35)",
  },

  avatarRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: -48,
    marginBottom: 12,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: "#0a0f1e",
  },
  followButton: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 4,
  },
  followText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
    letterSpacing: 0.4,
  },

  infoContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  name: {
    fontSize: 22,
    fontWeight: "800",
    color: "#f1f5f9",
    letterSpacing: 0.2,
  },
  username: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 10,
    letterSpacing: 0.3,
  },
  bio: {
    fontSize: 14,
    color: "#94a3b8",
    lineHeight: 21,
  },

  divider: {
    height: 1,
    backgroundColor: "#1e293b",
    marginHorizontal: 20,
    marginBottom: 20,
  },

  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#475569",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 16,
  },

  jobEntry: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 14,
  },
  jobDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2563eb",
    marginTop: 6,
  },
  jobContent: {
    flex: 1,
  },
  jobRole: {
    fontSize: 15,
    fontWeight: "700",
    color: "#e2e8f0",
    marginBottom: 2,
  },
  jobCompany: {
    fontSize: 13,
    color: "#64748b",
    marginBottom: 6,
  },
  jobDesc: {
    fontSize: 13,
    color: "#94a3b8",
    lineHeight: 19,
  },

  skillsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  skillTag: {
    backgroundColor: "#0f172a",
    borderWidth: 1,
    borderColor: "#1e3a5f",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
  },
  skillText: {
    color: "#93c5fd",
    fontSize: 13,
    fontWeight: "500",
  },

  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 14,
  },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  contactLabel: {
    fontSize: 11,
    color: "#475569",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  contactValue: {
    fontSize: 14,
    color: "#cbd5e1",
    fontWeight: "500",
  },
});