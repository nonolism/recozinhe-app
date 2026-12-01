export const colors = {
  background: '#F6F1E6', 
  dark: '#231F18', 
  darkSoft: '#46413A', 
  green: '#5E7F45', 
  greenDark: '#4A6636', 
  greenLight: '#8CC26B', 
  greenBorder: '#B5CBA6', 
  greenTint: '#E6F2DC', 
  chipSelected: '#D7E8C8', 
  sticker: '#E7F7D7', 
  orange: '#E0714F', 
  orangeDark: '#B04A2A', 
  red: '#F04444', 
  pink: '#FDE2E2',
  textSecondary: '#5F5A4E', 
  onDarkSecondary: '#D8D1C1', 
  outline: '#7A7363', 
  surfaceContainer: '#EFE9DC', 
  placeholder: '#D9D9D9', 
  white: '#FFFFFF',
  border: '#E4DFD3', 
  black: '#0F0F0F', 
};

export const fonts = {
  title: 'SpaceGrotesk_700Bold',
  medium: 'SpaceGrotesk_500Medium',
};

export const type = {
  headlineMedium: { fontFamily: fonts.title, fontSize: 28, lineHeight: 36 },
  headlineSmall: { fontFamily: fonts.medium, fontSize: 24, lineHeight: 32 },
  titleLarge: { fontFamily: fonts.medium, fontSize: 22, lineHeight: 28 },
  sectionTitle: { fontFamily: fonts.title, fontSize: 22, lineHeight: 28 },
  titleMedium: { fontFamily: fonts.medium, fontSize: 16, lineHeight: 24 },
  bodyLarge: { fontSize: 16, lineHeight: 24 },
  bodyMedium: { fontSize: 14, lineHeight: 20 },
  bodySmall: { fontSize: 12, lineHeight: 16 },
  labelLarge: { fontSize: 14, lineHeight: 20, fontWeight: '500', letterSpacing: 0.1 },
  labelMedium: { fontSize: 12, lineHeight: 16, fontWeight: '500', letterSpacing: 0.5 },
};

export const sizes = {
  touchTarget: 48, 
  button: 40, 
  iconButton: 40, 
  icon: 24, 
  navBar: 80, 
  topAppBar: 64, 
  fab: 56, 
  textField: 56, 
  searchBar: 56, 
  chip: 32, 
  margin: 16, 
};

export const BOTTOM_SPACE = sizes.navBar + 24;
export const BOTTOM_SPACE_WITH_FAB = sizes.navBar + sizes.fab + 32;
