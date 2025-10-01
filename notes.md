1---- npm install clsx tailwind-merge
2--- put these into your vite.config.js file 
ssr:{
    noExternal: [/@syncfusion/]
  }
 3--- than install the packages that are given for components of suncfusion 
4 --- get the license key 
5--- add inside of main.tsx 
import { registerLicense } from '@syncfusion/ej2-base';

// Register Syncfusion license
registerLicense(import.meta.env.VITE_SYNC_FUSION_LICENSE_KEY);