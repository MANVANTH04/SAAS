import { Section } from "../shared/Section";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Mail, Building2, MapPin } from "lucide-react";

const contacts = [
    {
        title: "General Inquiries",
        email: "hello@socialgenius.ai",
        icon: Mail
    },
    {
        title: "Sales & Partnerships",
        email: "sales@socialgenius.ai",
        icon: Mail
    },
    {
        title: "Support",
        email: "support@socialgenius.ai",
        icon: Mail
    },
    {
        title: "Press",
        email: "press@socialgenius.ai",
        icon: Mail
    }
]

const offices = [
    {
        name: "Headquarters",
        address: "123 Market Street, Suite 400, San Francisco, CA 94103",
        icon: Building2
    },
    {
        name: "East Coast Office",
        address: "456 Broadway, Floor 12, New York, NY 10013",
        icon: MapPin
    }
]

export default function ContactInfo() {
  return (
    <Section title="Get In Touch">
        <div className="grid md:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Contact Us</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {contacts.map(contact => (
                        <div key={contact.title}>
                            <h4 className="font-semibold flex items-center gap-2"><contact.icon className="w-4 h-4 text-primary" /> {contact.title}</h4>
                            <a href={`mailto:${contact.email}`} className="text-muted-foreground hover:text-primary">{contact.email}</a>
                        </div>
                    ))}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Our Offices</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     {offices.map(office => (
                        <div key={office.name}>
                            <h4 className="font-semibold flex items-center gap-2"><office.icon className="w-4 h-4 text-primary" /> {office.name}</h4>
                            <p className="text-muted-foreground">{office.address}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    </Section>
  );
}