Hice lo que dijiste, pero aun no me funciona. Y aun me sale un error que olvide mencionarlo antes, cuando le doy a jugar o trato de mover al personaje me sale este error: ERROR [TypeError: Cannot convert undefined value to object]

Code: PropsRegistryGarbageCollector.ts
77 | unprocessColorsInProps(props);
78 | unprocessColorsInProps(style);

> 79 | for (const key of keysLastWrittenByAnimatedStyle) {

     |   ^

80 | const unprocess = STYLE_BUILDER_VALUE_UNPROCESSORS[key];
81 | if (!unprocess) {
82 | continue;
Call Stack
unprocessSettledUpdate (node_modules\react-native-reanimated\src\PropsRegistryGarbageCollector.ts:79:3)
syncPropsBackToReact (node_modules\react-native-reanimated\src\PropsRegistryGarbageCollector.ts:52:29) No se a que se deba. Al menos ya la musica cambia al cambiar la pantalla, quedo genial.
Pero necesito arrelar este error y hacer que el guerrero se mueva.

npx expo install react-native-reanimated react-native-worklets react-native-gesture-handler @shopify/react-native-skia
npx expo start -c
