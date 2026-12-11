import { Plotting } from "../types/entities/monitoring.entity";

export const formatPlottingDisplay = (plottings: Plotting[]) => {
  if (plottings.length === 0) return [];
  
  // Grouper par espèce
  const bySpecies = plottings.reduce((acc, plotting) => {
    const speciesKey = plotting.species?.mg_name || 'Inconnu';
    const scientificName = plotting.species?.scientific_name || '';
    
    if (!acc[speciesKey]) {
      acc[speciesKey] = {
        scientificName,
        plottings: []
      };
    }
    acc[speciesKey].plottings.push(plotting);
    return acc;
  }, {} as Record<string, { scientificName: string; plottings: Plotting[] }>);

  // Créer l'affichage formaté
  const result = [];
  
  for (const [speciesName, data] of Object.entries(bySpecies)) {
    const displayName = data.scientificName 
      ? `${speciesName} (${data.scientificName})`
      : speciesName;

    if (data.plottings.length === 1) {
      // Un seul semis : juste le nom de l'espèce
      result.push({
        ...data.plottings[0],
        display: displayName
      });
    } else {
      // Multiple semis : ajouter les vagues
      data.plottings.forEach((plotting, index) => {
        result.push({
          ...plotting,
          display: `${displayName} - Vague ${index + 1}`
        });
      });
    }
  }

  return result;
};