export type Leader = {
  name: string;
  title: string;
  bio: string;
  image: string;
  featured?: boolean;
};

// Replace the image URLs with locally supplied portraits in public/images/leadership/.
export const leadership: Leader[] = [
  {
    name: "Dr. Amara Eze",
    title: "Chancellor",
    bio: "A lifelong advocate for accessible, excellent technical education.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=85",
    featured: true,
  },
  {
    name: "Engr. Tunde Akinola",
    title: "Pro-Chancellor",
    bio: "Building enduring partnerships between industry and education.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=85",
    featured: true,
  },
  {
    name: "Professor Nneka Okafor",
    title: "Vice-Chancellor",
    bio: "Leading a new generation of curious minds and bold ideas.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=85",
    featured: true,
  },
  {
    name: "Dr. Ibrahim Musa",
    title: "Deputy Vice-Chancellor, Academic",
    bio: "Championing practical, student-centred learning.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Mrs. Bola Adeyemi",
    title: "Deputy Vice-Chancellor, Administration",
    bio: "Strengthening the systems that support student success.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Dr. Chidi Nwosu",
    title: "Deputy Vice-Chancellor, Research & Innovation",
    bio: "Turning ambitious research into meaningful progress.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Mrs. Lillian Adebayo",
    title: "Registrar",
    bio: "Keeping every student journey clear, fair and supported.",
    image:
      "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Mr. Samuel Danjuma",
    title: "Bursar",
    bio: "Responsible stewardship in service of an ambitious institution.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Dr. Feyi Williams",
    title: "University Librarian",
    bio: "Opening doors to knowledge, discovery and lifelong reading.",
    image:
      "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?auto=format&fit=crop&w=500&q=80",
  },
];
