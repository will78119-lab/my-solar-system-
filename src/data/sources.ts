export interface DataSource {
  id: string;
  url: string;
  host: string;
  titleKey: string;
  descKey: string;
}

export const DATA_SOURCES: DataSource[] = [
  {
    id: 'textureCredit',
    url: 'https://www.solarsystemscope.com/textures/',
    host: 'solarsystemscope.com',
    titleKey: 'sources.textureCredit.title',
    descKey: 'sources.textureCredit.desc',
  },
  {
    id: 'nssdc',
    url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/',
    host: 'nssdc.gsfc.nasa.gov',
    titleKey: 'sources.nssdc.title',
    descKey: 'sources.nssdc.desc',
  },
  {
    id: 'nasaScience',
    url: 'https://science.nasa.gov/solar-system/planets/',
    host: 'science.nasa.gov',
    titleKey: 'sources.nasaScience.title',
    descKey: 'sources.nasaScience.desc',
  },
  {
    id: 'nasaSun',
    url: 'https://science.nasa.gov/sun/facts/',
    host: 'science.nasa.gov',
    titleKey: 'sources.nasaSun.title',
    descKey: 'sources.nasaSun.desc',
  },
  {
    id: 'nasaMoons',
    url: 'https://spaceplace.nasa.gov/how-many-moons',
    host: 'spaceplace.nasa.gov',
    titleKey: 'sources.nasaMoons.title',
    descKey: 'sources.nasaMoons.desc',
  },
  {
    id: 'jpl',
    url: 'https://ssd.jpl.nasa.gov/sats/discovery.html',
    host: 'ssd.jpl.nasa.gov',
    titleKey: 'sources.jpl.title',
    descKey: 'sources.jpl.desc',
  },
  {
    id: 'nasaModels',
    url: 'https://science.nasa.gov/3d-resources/',
    host: 'science.nasa.gov',
    titleKey: 'sources.nasaModels.title',
    descKey: 'sources.nasaModels.desc',
  },
  {
    id: 'spaceRadar',
    url: 'https://models.spaceradar.ai/',
    host: 'models.spaceradar.ai',
    titleKey: 'sources.spaceRadar.title',
    descKey: 'sources.spaceRadar.desc',
  },
  {
    id: 'gol3msMarsTerrain',
    url: 'https://www.cgtrader.com/designers/gol3ms',
    host: 'cgtrader.com',
    titleKey: 'sources.gol3msMarsTerrain.title',
    descKey: 'sources.gol3msMarsTerrain.desc',
  },
  {
    id: 'olympusMonsModel',
    url: 'https://sketchfab.com/3d-models/mars-olympus-mons-53679864b41a43b0ae0459ce99d6adf0',
    host: 'sketchfab.com',
    titleKey: 'sources.olympusMonsModel.title',
    descKey: 'sources.olympusMonsModel.desc',
  },
  {
    id: 'moonSurfaceModel',
    url: 'https://sketchfab.com/3d-models/apollo-15-17-moon-1526n-textured-scan-699e3f98efa8488285f06fc5a5218abe',
    host: 'sketchfab.com',
    titleKey: 'sources.moonSurfaceModel.title',
    descKey: 'sources.moonSurfaceModel.desc',
  },
  {
    id: 'moonMaps',
    url: 'https://science.nasa.gov/3d-resources/',
    host: 'science.nasa.gov',
    titleKey: 'sources.moonMaps.title',
    descKey: 'sources.moonMaps.desc',
  },
  {
    id: 'williamModels',
    url: 'https://my-solar-system-psxl.vercel.app',
    host: 'my-solar-system-psxl.vercel.app',
    titleKey: 'sources.williamModels.title',
    descKey: 'sources.williamModels.desc',
  },
  {
    id: 'wikipedia',
    url: 'https://en.wikipedia.org/wiki/List_of_Solar_System_probes',
    host: 'en.wikipedia.org',
    titleKey: 'sources.wikipedia.title',
    descKey: 'sources.wikipedia.desc',
  },
  {
    id: 'nasa3dGithub',
    url: 'https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Models',
    host: 'github.com',
    titleKey: 'sources.nasa3dGithub.title',
    descKey: 'sources.nasa3dGithub.desc',
  },
  {
    id: 'esaBepi',
    url: 'https://www.esa.int/articles/about-us/directorates/science/bepicolombo/latest-updates-bepicolombo-s-arrival-at-mercury',
    host: 'esa.int',
    titleKey: 'sources.esaBepi.title',
    descKey: 'sources.esaBepi.desc',
  },
  {
    id: 'esa',
    url: 'https://www.esa.int/what-we-do/explore-discover-space/solar-system',
    host: 'esa.int',
    titleKey: 'sources.esa.title',
    descKey: 'sources.esa.desc',
  },
];
