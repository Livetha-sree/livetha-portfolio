import { useEffect, useState } from "react";
import { profile as staticProfile } from "../data/profile";
import { projects as staticProjects } from "../data/projects";
import { skillGroups as staticSkillGroups } from "../data/skills";
import { isSupabaseConfigured, supabase } from "./supabase";

const SKILL_CATEGORY_ORDER = [
  "Programming Languages",
  "Data Analytics",
  "Machine Learning",
  "Data Visualization",
  "Databases",
  "Development Tools",
  "Complementary Skills",
];

const PRIMARY_CATEGORIES = new Set([
  "Programming Languages",
  "Data Analytics",
  "Machine Learning",
  "Data Visualization",
]);

function mapProjectRow(row) {
  const staticMatch = staticProjects.find((p) => p.slug === row.slug);
  const hasSections = Array.isArray(row.sections) && row.sections.length > 0;
  const fallbackSections = row.detailed_description
    ? [
        {
          heading: "Project overview",
          paragraphs: row.detailed_description
            .split(/\n\n+/)
            .map((p) => p.trim())
            .filter(Boolean),
        },
      ]
    : staticMatch?.sections || [];

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    filterGroup: row.filter_group || "Analytics",
    status: row.status || (row.published ? "Completed" : "Draft"),
    verified: row.verified ?? row.published,
    featured: Boolean(row.featured),
    published: Boolean(row.published),
    displayOrder: row.display_order ?? 0,
    summary: row.short_description || "",
    detailedDescription: row.detailed_description || "",
    technologies: Array.isArray(row.technologies) ? row.technologies : [],
    repository: row.github_url || null,
    demo: row.demo_url || null,
    image: row.image_url || null,
    sections: hasSections ? row.sections : fallbackSections,
  };
}

export function groupSkillsForPublic(rows) {
  const byCategory = new Map();
  for (const row of rows) {
    if (!byCategory.has(row.category)) {
      byCategory.set(row.category, []);
    }
    byCategory.get(row.category).push({
      id: row.id,
      name: row.name,
      icon: row.icon || "Circle",
      proficiencyLabel: row.proficiency_label || null,
    });
  }

  const orderedCategories = [
    ...SKILL_CATEGORY_ORDER.filter((cat) => byCategory.has(cat)),
    ...[...byCategory.keys()].filter((cat) => !SKILL_CATEGORY_ORDER.includes(cat)),
  ];

  const primaryCategories = orderedCategories
    .filter((cat) => PRIMARY_CATEGORIES.has(cat))
    .map((cat) => ({
      title: cat,
      prominent: cat !== "Data Visualization",
      items: byCategory.get(cat),
    }));

  const complementaryCategories = orderedCategories
    .filter((cat) => !PRIMARY_CATEGORIES.has(cat))
    .map((cat) => ({
      title: cat,
      prominent: false,
      items: byCategory.get(cat),
    }));

  const groups = [];
  if (primaryCategories.length > 0) {
    groups.push({
      id: "primary",
      title: "Primary skills",
      description:
        "The tools and methods I want to use in data analyst and data scientist roles. These are listed without scores or expert labels.",
      categories: primaryCategories,
    });
  }
  if (complementaryCategories.length > 0) {
    groups.push({
      id: "complementary",
      title: "Complementary skills",
      description:
        "Supporting tools I use while building and sharing analysis. They sit beside the primary skill set.",
      categories: complementaryCategories,
    });
  }
  return groups;
}

export function useProjects({ featuredOnly = false } = {}) {
  const [data, setData] = useState(() =>
    featuredOnly ? staticProjects.filter((p) => p.featured) : staticProjects,
  );
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;

    async function load() {
      setLoading(true);
      setError(null);
      let query = supabase
        .from("projects")
        .select("*")
        .eq("published", true)
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (featuredOnly) {
        query = query.eq("featured", true);
      }

      const { data: rows, error: err } = await query;
      if (!active) return;
      if (err) {
        setError(err.message);
      } else if (rows && rows.length > 0) {
        setData(rows.map(mapProjectRow));
      } else if (rows) {
        setData([]);
      }
      setLoading(false);
    }

    load();
    return () => {
      active = false;
    };
  }, [featuredOnly]);

  return { projects: data, loading, error };
}

export function useProject(slug) {
  const [project, setProject] = useState(() =>
    staticProjects.find((p) => p.slug === slug) || null,
  );
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;

    async function load() {
      setLoading(true);
      setError(null);
      const { data: row, error: err } = await supabase
        .from("projects")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();

      if (!active) return;
      if (err) {
        setError(err.message);
      } else {
        setProject(row ? mapProjectRow(row) : null);
      }
      setLoading(false);
    }

    load();
    return () => {
      active = false;
    };
  }, [slug]);

  return { project, loading, error };
}

export function useSkills() {
  const [groups, setGroups] = useState(staticSkillGroups);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;

    async function load() {
      setLoading(true);
      setError(null);
      const { data: rows, error: err } = await supabase
        .from("skills")
        .select("*")
        .eq("visible", true)
        .order("display_order", { ascending: true })
        .order("name", { ascending: true });

      if (!active) return;
      if (err) {
        setError(err.message);
      } else if (rows && rows.length > 0) {
        setGroups(groupSkillsForPublic(rows));
      } else if (rows) {
        setGroups([]);
      }
      setLoading(false);
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  return { skillGroups: groups, loading, error };
}

export function useProfile() {
  const [data, setData] = useState(staticProfile);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;

    async function load() {
      setLoading(true);
      const { data: row } = await supabase
        .from("profile")
        .select("*")
        .eq("id", 1)
        .maybeSingle();

      if (!active) return;
      if (row) {
        setData({
          ...staticProfile,
          name: row.name || staticProfile.name,
          monogram: row.monogram || staticProfile.monogram,
          headline: row.headline || staticProfile.headline,
          subtitle: row.subtitle || staticProfile.subtitle,
          description: row.hero_description || staticProfile.description,
          photo: {
            ...staticProfile.photo,
            src: row.photo_url || staticProfile.photo.src,
            available: Boolean(row.photo_url || staticProfile.photo.available),
          },
          social: {
            github: row.github_url ?? staticProfile.social.github,
            linkedin: row.linkedin_url ?? staticProfile.social.linkedin,
            email: row.email ?? staticProfile.social.email,
          },
        });
      }
      setLoading(false);
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  return { profile: data, loading };
}
