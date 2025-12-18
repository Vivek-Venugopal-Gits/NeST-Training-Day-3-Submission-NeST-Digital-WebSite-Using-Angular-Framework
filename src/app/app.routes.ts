import { Routes } from '@angular/router';
import { About } from './Pages/about/about';
import { Contact } from './Pages/contacts/contact';
import { Services } from './Pages/services/services';
import { Cloudservices } from './Pages/services/cloudservices/cloudservices';
import { Cybersecurity } from './Pages/services/cybersecurity/cybersecurity';
import { Dataengineering } from './Pages/services/dataengineering/dataengineering';
import { Devops } from './Pages/services/devops/devops';
import { Home } from './home/home';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'about', component: About},
    {path: 'contact', component: Contact},
    {path: 'services', component: Services},
    {path: 'services/cloudservices', component: Cloudservices},
    {path: 'services/cybersecurity', component: Cybersecurity},
    {path: 'services/dataengineering', component: Dataengineering},
    {path: 'services/devops', component: Devops},
];
