import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CalendarDays, Inbox, LogOut, MessageSquare, Plus, Star, Users } from "lucide-react";
import {
  deleteService,
  deleteStylist,
  deleteTestimonial,
  logoutAdmin,
  updateAppointmentStatus,
  upsertService,
  upsertStylist,
  upsertTestimonial,
} from "@/app/admin/actions";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { getAdminRecords } from "@/lib/data";
import type { Service, Stylist, Testimonial } from "@/lib/types";

const inputClass =
  "h-10 w-full rounded-[6px] border border-white/10 bg-black/45 px-3 text-sm text-white outline-none focus:border-gold/50";
const areaClass =
  "min-h-20 w-full resize-none rounded-[6px] border border-white/10 bg-black/45 px-3 py-2 text-sm text-white outline-none focus:border-gold/50";

function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#0a0a0a] px-4 py-6 text-white">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6 flex flex-col justify-between gap-4 rounded-[8px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl md:flex-row md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-gold">
              Aura Salon
            </p>
            <h1 className="mt-2 text-3xl font-semibold">Admin Dashboard</h1>
          </div>
          <div className="flex gap-3">
            <Link
              href="/"
              className="inline-flex h-10 items-center rounded-[6px] border border-white/10 px-4 text-sm text-white/75 hover:text-light-gold"
            >
              View Site
            </Link>
            <form action={logoutAdmin}>
              <button className="inline-flex h-10 items-center gap-2 rounded-[6px] bg-gold px-4 text-sm font-semibold text-black hover:bg-light-gold">
                <LogOut size={16} />
                Logout
              </button>
            </form>
          </div>
        </div>
        {children}
      </div>
    </main>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof CalendarDays;
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-[8px] border border-white/10 bg-[#111111] p-5">
      <Icon className="text-light-gold" size={22} />
      <p className="mt-4 text-3xl font-semibold">{value}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}

function AdminSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[8px] border border-white/10 bg-[#111111] p-5">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function ServiceForm({ service }: { service?: Service }) {
  return (
    <form action={upsertService} className="grid gap-3 rounded-[8px] border border-white/10 bg-black/30 p-4 md:grid-cols-2">
      <input type="hidden" name="id" defaultValue={service?.id} />
      <input name="name" required placeholder="Service name" defaultValue={service?.name} className={inputClass} />
      <input name="price" required type="number" min="0" step="1" placeholder="Price" defaultValue={service?.price} className={inputClass} />
      <input name="image_url" placeholder="Image URL" defaultValue={service?.image_url ?? ""} className={`${inputClass} md:col-span-2`} />
      <textarea name="description" required placeholder="Description" defaultValue={service?.description} className={`${areaClass} md:col-span-2`} />
      <label className="flex items-center gap-2 text-sm text-white/75">
        <input name="is_active" type="checkbox" defaultChecked={service?.is_active ?? true} />
        Active
      </label>
      <button className="h-10 rounded-[6px] bg-gold px-4 text-sm font-semibold text-black hover:bg-light-gold">
        {service ? "Save Service" : "Add Service"}
      </button>
    </form>
  );
}

function StylistForm({ stylist }: { stylist?: Stylist }) {
  return (
    <form action={upsertStylist} className="grid gap-3 rounded-[8px] border border-white/10 bg-black/30 p-4 md:grid-cols-2">
      <input type="hidden" name="id" defaultValue={stylist?.id} />
      <input name="name" required placeholder="Name" defaultValue={stylist?.name} className={inputClass} />
      <input name="role" required placeholder="Role" defaultValue={stylist?.role} className={inputClass} />
      <input name="experience" required placeholder="Experience" defaultValue={stylist?.experience} className={inputClass} />
      <input name="specialization" required placeholder="Specialization" defaultValue={stylist?.specialization} className={inputClass} />
      <input name="image_url" placeholder="Image URL" defaultValue={stylist?.image_url ?? ""} className={`${inputClass} md:col-span-2`} />
      <label className="flex items-center gap-2 text-sm text-white/75">
        <input name="is_active" type="checkbox" defaultChecked={stylist?.is_active ?? true} />
        Active
      </label>
      <button className="h-10 rounded-[6px] bg-gold px-4 text-sm font-semibold text-black hover:bg-light-gold">
        {stylist ? "Save Stylist" : "Add Stylist"}
      </button>
    </form>
  );
}

function TestimonialForm({ testimonial }: { testimonial?: Testimonial }) {
  return (
    <form action={upsertTestimonial} className="grid gap-3 rounded-[8px] border border-white/10 bg-black/30 p-4 md:grid-cols-2">
      <input type="hidden" name="id" defaultValue={testimonial?.id} />
      <input name="client_name" required placeholder="Client name" defaultValue={testimonial?.client_name} className={inputClass} />
      <input name="rating" required type="number" min="1" max="5" step="0.1" placeholder="Rating" defaultValue={testimonial?.rating ?? 5} className={inputClass} />
      <input name="image_url" placeholder="Image URL" defaultValue={testimonial?.image_url ?? ""} className={`${inputClass} md:col-span-2`} />
      <textarea name="message" required placeholder="Review message" defaultValue={testimonial?.message} className={`${areaClass} md:col-span-2`} />
      <button className="h-10 rounded-[6px] bg-gold px-4 text-sm font-semibold text-black hover:bg-light-gold md:col-start-2">
        {testimonial ? "Save Review" : "Add Review"}
      </button>
    </form>
  );
}

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const data = await getAdminRecords();

  return (
    <AdminShell>
      {!data.configured ? (
        <div className="mb-6 rounded-[8px] border border-gold/30 bg-gold/10 p-4 text-sm text-light-gold">
          Supabase admin mode is not configured. Add NEXT_PUBLIC_SUPABASE_URL,
          NEXT_PUBLIC_SUPABASE_ANON_KEY, and server-only SUPABASE_SERVICE_ROLE_KEY
          to enable live dashboard CRUD.
        </div>
      ) : null}

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <StatCard icon={CalendarDays} label="Appointments" value={data.appointments.length} />
        <StatCard icon={Inbox} label="Inquiries" value={data.inquiries.length} />
        <StatCard icon={Users} label="Stylists" value={data.stylists.length} />
        <StatCard icon={Star} label="Reviews" value={data.testimonials.length} />
      </div>

      <div className="grid gap-6">
        <AdminSection title="Appointments">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.18em] text-muted">
                <tr>
                  <th className="pb-3">Client</th>
                  <th className="pb-3">Service</th>
                  <th className="pb-3">Stylist</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Contact</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {data.appointments.map((appointment) => (
                  <tr key={appointment.id}>
                    <td className="py-4">{appointment.full_name}</td>
                    <td>{appointment.service}</td>
                    <td>{appointment.stylist}</td>
                    <td>{appointment.appointment_date} at {appointment.appointment_time}</td>
                    <td>{appointment.phone}<br />{appointment.email}</td>
                    <td>
                      <form action={updateAppointmentStatus} className="flex gap-2">
                        <input type="hidden" name="id" value={appointment.id} />
                        <select name="status" defaultValue={appointment.status} className={inputClass}>
                          <option value="new">new</option>
                          <option value="confirmed">confirmed</option>
                          <option value="completed">completed</option>
                          <option value="cancelled">cancelled</option>
                        </select>
                        <button className="rounded-[6px] border border-gold/30 px-3 text-light-gold">Save</button>
                      </form>
                    </td>
                  </tr>
                ))}
                {!data.appointments.length ? (
                  <tr>
                    <td colSpan={6} className="py-6 text-muted">
                      No appointments yet.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </AdminSection>

        <AdminSection title="Inquiries">
          <div className="grid gap-3 md:grid-cols-2">
            {data.inquiries.map((inquiry) => (
              <article key={inquiry.id} className="rounded-[8px] border border-white/10 bg-black/30 p-4">
                <p className="font-semibold">{inquiry.name}</p>
                <p className="mt-1 text-sm text-muted">{inquiry.email} {inquiry.phone ? `| ${inquiry.phone}` : ""}</p>
                <p className="mt-3 text-sm leading-6 text-white/75">{inquiry.message}</p>
              </article>
            ))}
            {!data.inquiries.length ? (
              <p className="text-sm text-muted">No inquiries yet.</p>
            ) : null}
          </div>
        </AdminSection>

        <AdminSection title="Services">
          <div className="grid gap-4">
            <div>
              <p className="mb-3 flex items-center gap-2 text-sm text-light-gold"><Plus size={16} /> Add Service</p>
              <ServiceForm />
            </div>
            {data.services.map((service) => (
              <div key={service.id} className="grid gap-3 rounded-[8px] border border-white/10 p-3 lg:grid-cols-[120px_1fr_auto]">
                <div className="relative h-24 overflow-hidden rounded-[6px] bg-black">
                  {service.image_url ? <Image src={service.image_url} alt="" fill sizes="120px" className="object-cover" /> : null}
                </div>
                <ServiceForm service={service} />
                <form action={deleteService}>
                  <input type="hidden" name="id" value={service.id} />
                  <button className="h-10 rounded-[6px] border border-red-400/30 px-4 text-sm text-red-200">Delete</button>
                </form>
              </div>
            ))}
          </div>
        </AdminSection>

        <AdminSection title="Stylists">
          <div className="grid gap-4">
            <div>
              <p className="mb-3 flex items-center gap-2 text-sm text-light-gold"><Users size={16} /> Add Stylist</p>
              <StylistForm />
            </div>
            {data.stylists.map((stylist) => (
              <div key={stylist.id} className="grid gap-3 rounded-[8px] border border-white/10 p-3 lg:grid-cols-[120px_1fr_auto]">
                <div className="relative h-24 overflow-hidden rounded-[6px] bg-black">
                  {stylist.image_url ? <Image src={stylist.image_url} alt="" fill sizes="120px" className="object-cover" /> : null}
                </div>
                <StylistForm stylist={stylist} />
                <form action={deleteStylist}>
                  <input type="hidden" name="id" value={stylist.id} />
                  <button className="h-10 rounded-[6px] border border-red-400/30 px-4 text-sm text-red-200">Delete</button>
                </form>
              </div>
            ))}
          </div>
        </AdminSection>

        <AdminSection title="Testimonials">
          <div className="grid gap-4">
            <div>
              <p className="mb-3 flex items-center gap-2 text-sm text-light-gold"><MessageSquare size={16} /> Add Testimonial</p>
              <TestimonialForm />
            </div>
            {data.testimonials.map((testimonial) => (
              <div key={testimonial.id} className="grid gap-3 rounded-[8px] border border-white/10 p-3 lg:grid-cols-[120px_1fr_auto]">
                <div className="relative h-24 overflow-hidden rounded-[6px] bg-black">
                  {testimonial.image_url ? <Image src={testimonial.image_url} alt="" fill sizes="120px" className="object-cover" /> : null}
                </div>
                <TestimonialForm testimonial={testimonial} />
                <form action={deleteTestimonial}>
                  <input type="hidden" name="id" value={testimonial.id} />
                  <button className="h-10 rounded-[6px] border border-red-400/30 px-4 text-sm text-red-200">Delete</button>
                </form>
              </div>
            ))}
          </div>
        </AdminSection>
      </div>
    </AdminShell>
  );
}
