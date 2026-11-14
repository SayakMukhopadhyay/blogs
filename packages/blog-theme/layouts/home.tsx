import { HomeLayout as FumadocsHomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '../lib/layout.shared';

export function HomeLayout({ appName, children }: LayoutProps<'/'> & { appName: string }) {
  return <FumadocsHomeLayout {...baseOptions(appName)}>{children}</FumadocsHomeLayout>;
}
