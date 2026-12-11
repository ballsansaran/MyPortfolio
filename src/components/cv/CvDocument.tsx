import {
  Font,
  Document,
  Page,
  View,
  Text,
  Link,
  Svg,
  Ellipse,
  StyleSheet,
} from "@react-pdf/renderer";
import {
  GALLERY_IDENTITY,
  CRAFT_PANELS,
  EDUCATION_ENTRIES,
  ARTIST_AVAILABILITY,
  ARTIST_PROFILE,
} from "@/components/gallery/content";
import type { SiteTheme } from "@/themes/types";
import { CV_EXPERIENCE, CV_SUMMARY } from "./content";

Font.registerHyphenationCallback((word) => [word]);

const styles = StyleSheet.create({
  page: {
    padding: 36,
    paddingBottom: 42,
    fontFamily: "Helvetica",
    fontSize: 9,
    lineHeight: 1.5,
  },
  header: { position: "relative", paddingTop: 7, paddingBottom: 24 },
  eyebrow: {
    fontSize: 7,
    letterSpacing: 2.2,
    textTransform: "uppercase",
    marginBottom: 18,
  },
  name: { fontSize: 51, lineHeight: 0.98, letterSpacing: -1.5 },
  role: {
    fontSize: 9,
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginTop: 16,
  },
  columns: { flexDirection: "row", gap: 25, marginTop: 18 },
  sidebar: { width: 147, padding: 15, borderRadius: 3 },
  main: { flex: 1 },
  label: {
    fontSize: 7,
    letterSpacing: 1.8,
    textTransform: "uppercase",
    marginBottom: 9,
  },
  section: { marginBottom: 22 },
  small: { fontSize: 8, lineHeight: 1.65 },
  skillTitle: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    marginTop: 9,
    marginBottom: 3,
  },
  job: { marginBottom: 15 },
  company: { fontSize: 11, fontFamily: "Helvetica-Bold", lineHeight: 1.2 },
  period: { fontSize: 7, marginTop: 4, marginBottom: 5, letterSpacing: 0.2 },
  summary: { fontSize: 8.6, lineHeight: 1.55 },
  footer: {
    position: "absolute",
    bottom: 22,
    left: 36,
    right: 36,
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 6.5,
    letterSpacing: 1.2,
  },
});

export function CvDocument({ theme }: { theme: SiteTheme }) {
  const c = theme.colors;
  const gallery = theme.id === "gallery";
  return (
    <Document
      title="Sansaran Phanchan | Curriculum Vitae"
      author={GALLERY_IDENTITY.name}
      subject={GALLERY_IDENTITY.role}
      language="en"
    >
      <Page
        size="A4"
        style={[
          styles.page,
          { backgroundColor: c.background, color: c.foreground },
        ]}
      >
        <View style={styles.header}>
          <Svg
            width="280"
            height="185"
            viewBox="0 0 280 185"
            style={{ position: "absolute", right: -18, top: -10 }}
          >
            {[0, 1, 2, 3, 4, 5, 6].map((ring) => (
              <Ellipse
                key={ring}
                cx="165"
                cy="90"
                rx={45 + ring * 16}
                ry={24 + ring * 11}
                fill="none"
                stroke={ring % 2 ? c.primary : c.outlineVariant}
                strokeOpacity={0.16}
                strokeWidth={0.6}
              />
            ))}
          </Svg>
          <Text style={[styles.eyebrow, { color: c.outline }]}>
            Selected experience / Curriculum vitae
          </Text>
          <Text
            style={[
              styles.name,
              { fontFamily: gallery ? "Times-Roman" : "Helvetica-Bold" },
            ]}
          >
            {GALLERY_IDENTITY.firstName}
            {"\n"}
            {GALLERY_IDENTITY.lastName}
          </Text>
          <Text style={styles.role}>{GALLERY_IDENTITY.role}</Text>
          <Text style={[styles.small, { color: c.outline, marginTop: 8 }]}>
            {ARTIST_PROFILE.find((item) => item.label === "Experience")?.value}{" "}
            experience
          </Text>
        </View>
        <View style={styles.columns}>
          <View
            style={[styles.sidebar, { backgroundColor: c.surfaceContainerLow }]}
          >
            <View style={styles.section}>
              <Text style={styles.label}>Contact</Text>
              <Text style={[styles.small, { marginBottom: 8 }]}>
                {GALLERY_IDENTITY.location}
                {"\n"}Thailand
              </Text>
              <Link
                src={`mailto:${GALLERY_IDENTITY.email}`}
                style={[
                  styles.small,
                  { color: c.foreground, textDecoration: "none" },
                ]}
              >
                {GALLERY_IDENTITY.email}
              </Link>
              <Link
                src={GALLERY_IDENTITY.githubUrl}
                style={[
                  styles.small,
                  { color: c.foreground, textDecoration: "none", marginTop: 5 },
                ]}
              >
                {GALLERY_IDENTITY.github}
              </Link>
            </View>
            <View style={styles.section}>
              <Text style={styles.label}>Expertise</Text>
              {CRAFT_PANELS.map((panel) => (
                <View key={panel.index}>
                  <Text style={styles.skillTitle}>{panel.title}</Text>
                  <Text style={[styles.small, { color: c.outline }]}>
                    {panel.tools.join(" · ")}
                  </Text>
                </View>
              ))}
            </View>
            <View style={styles.section}>
              <Text style={styles.label}>Education</Text>
              <Text style={[styles.small, { fontFamily: "Helvetica-Bold" }]}>
                {EDUCATION_ENTRIES[0].degree}
              </Text>
              <Text style={[styles.small, { color: c.outline, marginTop: 5 }]}>
                {EDUCATION_ENTRIES[0].field}
                {"\n"}
                {EDUCATION_ENTRIES[0].institution}
                {"\n"}
                {EDUCATION_ENTRIES[0].meta}
              </Text>
            </View>
            <View>
              <Text style={styles.label}>Available for</Text>
              <Text style={[styles.small, { color: c.outline }]}>
                {ARTIST_AVAILABILITY.join(" / ")}
              </Text>
            </View>
          </View>
          <View style={styles.main}>
            <View style={{ marginBottom: 20 }}>
              <Text style={styles.label}>The approach</Text>
              <Text style={styles.summary}>{CV_SUMMARY}</Text>
            </View>
            <Text style={styles.label}>Work experience</Text>
            {CV_EXPERIENCE.map((job) => (
              <View key={job.company} style={styles.job} wrap={false}>
                <Text style={styles.company}>{job.company}</Text>
                <Text style={[styles.period, { color: c.outline }]}>
                  {job.period}
                </Text>
                <Text style={styles.summary}>{job.summary}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={[styles.footer, { color: c.outline }]} fixed>
          <Text>SANSARAN PHANCHAN / PORTFOLIO</Text>
          <Text
            render={({ pageNumber, totalPages }) =>
              `${String(pageNumber).padStart(2, "0")} / ${String(totalPages).padStart(2, "0")}`
            }
          />
        </View>
      </Page>
    </Document>
  );
}
