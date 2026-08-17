import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { fetchAdminAppointments, updateAppointmentStatus } from '../../services/adminAppointmentService';
import { SupabaseAppointment } from '../../types';
import { CLINIC_INFO } from '../../data/clinicData';
import { AppointmentDetailModal } from '../../components/admin/AppointmentDetailModal';
import {
  Stethoscope,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  Search,
  Filter,
  RefreshCw,
  LogOut,
  ChevronRight,
  CheckCircle2,
  Clock3,
  XCircle,
  AlertCircle,
  Activity,
  FileText,
  ExternalLink,
  ShieldCheck,
  Building2,
  Plus
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAdminAuth();

  const [appointments, setAppointments] = useState<SupabaseAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [dateFilter, setDateFilter] = useState<string>('ALL'); // 'ALL', 'TODAY', or specific YYYY-MM-DD

  // Selected appointment for detail modal
  const [selectedAppointment, setSelectedAppointment] = useState<SupabaseAppointment | null>(null);

  // Load appointments from Supabase
  const loadAppointments = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setErrorMessage(null);

    const result = await fetchAdminAppointments();

    if (result.error) {
      setErrorMessage(result.error);
    } else {
      setAppointments(result.data);
    }

    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login', { replace: true });
  };

  // Status badge styling helper
  const getStatusBadge = (status: string) => {
    const s = (status || 'REQUEST_RECEIVED').toUpperCase();
    switch (s) {
      case 'CONFIRMED':
        return {
          bg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
          label: 'Confirmed'
        };
      case 'COMPLETED':
        return {
          bg: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
          label: 'Completed'
        };
      case 'CANCELLED':
        return {
          bg: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
          label: 'Cancelled'
        };
      case 'PENDING':
      case 'REQUEST_RECEIVED':
      default:
        return {
          bg: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
          label: 'Pending'
        };
    }
  };

  // Calculate Metrics from current database appointments
  const metrics = useMemo(() => {
    const total = appointments.length;
    let pending = 0;
    let confirmed = 0;
    let completed = 0;
    let cancelled = 0;

    appointments.forEach((item) => {
      const s = (item.status || 'REQUEST_RECEIVED').toUpperCase();
      if (s === 'CONFIRMED') confirmed++;
      else if (s === 'COMPLETED') completed++;
      else if (s === 'CANCELLED') cancelled++;
      else pending++;
    });

    return { total, pending, confirmed, completed, cancelled };
  }, [appointments]);

  // Filtered Appointments
  const filteredAppointments = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];

    return appointments.filter((item) => {
      // 1. Search text filter (name, phone, email, reference_id, doctor, appointment_type)
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        item.full_name?.toLowerCase().includes(q) ||
        item.phone_number?.toLowerCase().includes(q) ||
        item.email?.toLowerCase().includes(q) ||
        item.reference_id?.toLowerCase().includes(q) ||
        item.preferred_doctor?.toLowerCase().includes(q) ||
        item.appointment_type?.toLowerCase().includes(q);

      // 2. Status filter
      let matchStatus = true;
      if (statusFilter !== 'ALL') {
        const itemStatus = (item.status || 'REQUEST_RECEIVED').toUpperCase();
        if (statusFilter === 'PENDING') {
          matchStatus = itemStatus === 'PENDING' || itemStatus === 'REQUEST_RECEIVED';
        } else {
          matchStatus = itemStatus === statusFilter;
        }
      }

      // 3. Date filter
      let matchDate = true;
      if (dateFilter === 'TODAY') {
        matchDate = item.preferred_date === todayStr || item.created_at?.startsWith(todayStr);
      } else if (dateFilter !== 'ALL') {
        matchDate = item.preferred_date === dateFilter;
      }

      return matchSearch && matchStatus && matchDate;
    });
  }, [appointments, searchQuery, statusFilter, dateFilter]);

  const handleUpdateStatusInList = (updated: SupabaseAppointment) => {
    setAppointments((prev) =>
      prev.map((item) =>
        (item.id !== undefined && item.id === updated.id) || item.reference_id === updated.reference_id
          ? updated
          : item
      )
    );
    if (selectedAppointment && selectedAppointment.reference_id === updated.reference_id) {
      setSelectedAppointment(updated);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 selection:bg-teal-500 selection:text-white flex flex-col font-sans">
      {/* Top Admin Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#111827]/95 backdrop-blur-md border-b border-white/10 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left Brand */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-[#0B74C9] p-0.5 shadow-md shadow-teal-500/20">
                <div className="w-full h-full bg-[#0E1524] rounded-[10px] flex items-center justify-center text-teal-400">
                  <Stethoscope className="w-5 h-5" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base font-extrabold text-white leading-tight">
                    {CLINIC_INFO.name}
                  </h1>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30 uppercase tracking-wider">
                    Admin Portal
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Logged in as <span className="text-slate-200 font-medium">{user?.email}</span>
                </p>
              </div>
            </div>

            {/* Right Action Controls */}
            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                to="/"
                target="_blank"
                rel="noreferrer"
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 hover:text-white border border-white/10 transition-colors"
                title="Open Public Clinic Website"
              >
                <span>Live Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => loadAppointments(true)}
                disabled={refreshing || loading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200 border border-white/10 transition-all disabled:opacity-50"
                title="Refresh Appointments Data"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-teal-400 ${refreshing ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-xs font-bold text-rose-300 border border-rose-500/30 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5 text-rose-400" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Page Title & Intro */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Appointments Management
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Real-time patient bookings submitted directly through your clinic portal.
            </p>
          </div>
        </div>

        {/* Supabase Error Alert if connection fails */}
        {errorMessage && (
          <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-start justify-between gap-3 text-xs text-rose-200">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-rose-300 text-sm block">Database Query Notice</span>
                <p className="mt-0.5 leading-relaxed">{errorMessage}</p>
              </div>
            </div>
            <button
              onClick={() => loadAppointments(true)}
              className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 font-semibold text-xs transition-colors shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {/* 5 Summary Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {/* Card 1: Total */}
          <div className="bg-[#151D30] border border-white/10 rounded-2xl p-4 shadow-lg">
            <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-2">
              <span>Total Bookings</span>
              <Activity className="w-4 h-4 text-teal-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white">{metrics.total}</div>
            <span className="text-[11px] text-slate-500 mt-1 block">All registered requests</span>
          </div>

          {/* Card 2: Pending */}
          <div 
            onClick={() => setStatusFilter(statusFilter === 'PENDING' ? 'ALL' : 'PENDING')}
            className={`cursor-pointer bg-[#151D30] border rounded-2xl p-4 shadow-lg transition-all ${
              statusFilter === 'PENDING' ? 'border-amber-400/80 ring-1 ring-amber-400/50' : 'border-white/10 hover:border-amber-500/40'
            }`}
          >
            <div className="flex items-center justify-between text-amber-400 text-xs font-semibold mb-2">
              <span>Pending</span>
              <Clock3 className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-amber-300">{metrics.pending}</div>
            <span className="text-[11px] text-slate-400 mt-1 block">Awaiting confirmation</span>
          </div>

          {/* Card 3: Confirmed */}
          <div 
            onClick={() => setStatusFilter(statusFilter === 'CONFIRMED' ? 'ALL' : 'CONFIRMED')}
            className={`cursor-pointer bg-[#151D30] border rounded-2xl p-4 shadow-lg transition-all ${
              statusFilter === 'CONFIRMED' ? 'border-emerald-400/80 ring-1 ring-emerald-400/50' : 'border-white/10 hover:border-emerald-500/40'
            }`}
          >
            <div className="flex items-center justify-between text-emerald-400 text-xs font-semibold mb-2">
              <span>Confirmed</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-300">{metrics.confirmed}</div>
            <span className="text-[11px] text-slate-400 mt-1 block">Approved slots</span>
          </div>

          {/* Card 4: Completed */}
          <div 
            onClick={() => setStatusFilter(statusFilter === 'COMPLETED' ? 'ALL' : 'COMPLETED')}
            className={`cursor-pointer bg-[#151D30] border rounded-2xl p-4 shadow-lg transition-all ${
              statusFilter === 'COMPLETED' ? 'border-blue-400/80 ring-1 ring-blue-400/50' : 'border-white/10 hover:border-blue-500/40'
            }`}
          >
            <div className="flex items-center justify-between text-blue-400 text-xs font-semibold mb-2">
              <span>Completed</span>
              <Building2 className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-blue-300">{metrics.completed}</div>
            <span className="text-[11px] text-slate-400 mt-1 block">Attended & Done</span>
          </div>

          {/* Card 5: Cancelled */}
          <div 
            onClick={() => setStatusFilter(statusFilter === 'CANCELLED' ? 'ALL' : 'CANCELLED')}
            className={`cursor-pointer bg-[#151D30] border rounded-2xl p-4 shadow-lg transition-all ${
              statusFilter === 'CANCELLED' ? 'border-rose-400/80 ring-1 ring-rose-400/50' : 'border-white/10 hover:border-rose-500/40'
            }`}
          >
            <div className="flex items-center justify-between text-rose-400 text-xs font-semibold mb-2">
              <span>Cancelled</span>
              <XCircle className="w-4 h-4 text-rose-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-rose-300">{metrics.cancelled}</div>
            <span className="text-[11px] text-slate-400 mt-1 block">Voided requests</span>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-[#151D30] border border-white/10 rounded-2xl p-4 shadow-lg space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="sm:col-span-6 relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by patient name, phone, email, reference ID..."
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#0E1524] border border-white/10 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Status Filter */}
            <div className="sm:col-span-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full py-2.5 px-3 rounded-xl bg-[#0E1524] border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all cursor-pointer"
              >
                <option value="ALL">All Statuses ({appointments.length})</option>
                <option value="PENDING">Pending / New ({metrics.pending})</option>
                <option value="CONFIRMED">Confirmed ({metrics.confirmed})</option>
                <option value="COMPLETED">Completed ({metrics.completed})</option>
                <option value="CANCELLED">Cancelled ({metrics.cancelled})</option>
              </select>
            </div>

            {/* Date Filter */}
            <div className="sm:col-span-3">
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full py-2.5 px-3 rounded-xl bg-[#0E1524] border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all cursor-pointer"
              >
                <option value="ALL">All Dates</option>
                <option value="TODAY">Today's Appointments</option>
              </select>
            </div>
          </div>

          {/* Active filters pill list */}
          {(statusFilter !== 'ALL' || dateFilter !== 'ALL' || searchQuery) && (
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/5 text-xs text-slate-400">
              <span>Active filters:</span>
              {statusFilter !== 'ALL' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-500/15 text-teal-300 border border-teal-500/30 text-[11px]">
                  Status: {statusFilter}
                  <button onClick={() => setStatusFilter('ALL')} className="hover:text-white ml-0.5">×</button>
                </span>
              )}
              {dateFilter !== 'ALL' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-500/15 text-teal-300 border border-teal-500/30 text-[11px]">
                  Date: {dateFilter}
                  <button onClick={() => setDateFilter('ALL')} className="hover:text-white ml-0.5">×</button>
                </span>
              )}
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-500/15 text-teal-300 border border-teal-500/30 text-[11px]">
                  Search: "{searchQuery}"
                  <button onClick={() => setSearchQuery('')} className="hover:text-white ml-0.5">×</button>
                </span>
              )}
              <button
                onClick={() => {
                  setStatusFilter('ALL');
                  setDateFilter('ALL');
                  setSearchQuery('');
                }}
                className="text-[11px] text-teal-400 hover:underline ml-2"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

        {/* Appointments Table / Cards Section */}
        <div className="bg-[#151D30] border border-white/10 rounded-2xl shadow-xl overflow-hidden">
          {/* Header count */}
          <div className="p-4 sm:px-6 border-b border-white/10 flex items-center justify-between bg-[#111827]">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-teal-400" />
              <h3 className="text-sm font-bold text-white">
                Appointments List ({filteredAppointments.length})
              </h3>
            </div>
            <span className="text-[11px] text-slate-400">
              Click any row to open patient details & update status
            </span>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="py-20 text-center space-y-3">
              <RefreshCw className="w-8 h-8 text-teal-400 animate-spin mx-auto" />
              <p className="text-xs text-slate-400">Loading appointments from Supabase...</p>
            </div>
          ) : filteredAppointments.length === 0 ? (
            /* Empty State */
            <div className="py-16 px-4 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-slate-400">
                <Calendar className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-white">No Appointments Found</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                {searchQuery || statusFilter !== 'ALL' || dateFilter !== 'ALL'
                  ? 'No records match your active search and filter criteria.'
                  : 'No appointment requests have been submitted yet. Test by submitting a booking request on the clinic appointment page.'}
              </p>
              {(searchQuery || statusFilter !== 'ALL' || dateFilter !== 'ALL') && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('ALL');
                    setDateFilter('ALL');
                  }}
                  className="px-4 py-2 rounded-xl bg-teal-500/20 text-teal-300 font-semibold text-xs hover:bg-teal-500/30 transition-colors"
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            /* Data Table (Desktop) + Cards (Mobile) */
            <>
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-[#0E1524] text-slate-400 uppercase tracking-wider font-semibold text-[11px] border-b border-white/10">
                    <tr>
                      <th className="py-3.5 px-4">Ref ID / Created</th>
                      <th className="py-3.5 px-4">Patient Name</th>
                      <th className="py-3.5 px-4">Contact</th>
                      <th className="py-3.5 px-4">Doctor</th>
                      <th className="py-3.5 px-4">Service</th>
                      <th className="py-3.5 px-4">Appt Slot</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredAppointments.map((appt) => {
                      const badge = getStatusBadge(appt.status);
                      return (
                        <tr
                          key={appt.reference_id || String(appt.id)}
                          onClick={() => setSelectedAppointment(appt)}
                          className="hover:bg-white/[0.04] transition-colors cursor-pointer group"
                        >
                          {/* Reference ID & Date */}
                          <td className="py-3.5 px-4">
                            <span className="font-mono font-bold text-teal-300 block text-xs">
                              {appt.reference_id}
                            </span>
                            <span className="text-[10px] text-slate-500">
                              {new Date(appt.created_at || Date.now()).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                          </td>

                          {/* Patient Name & Type */}
                          <td className="py-3.5 px-4">
                            <span className="font-bold text-white block group-hover:text-teal-300 transition-colors">
                              {appt.full_name}
                            </span>
                            <span className="text-[10px] text-slate-400 capitalize">
                              {appt.patient_type === 'new' ? 'New Patient' : 'Follow-up'}
                            </span>
                          </td>

                          {/* Contact (Phone / Email) */}
                          <td className="py-3.5 px-4">
                            <div className="font-medium text-slate-200">{appt.phone_number}</div>
                            {appt.email && (
                              <div className="text-[10px] text-slate-400 truncate max-w-[140px]">{appt.email}</div>
                            )}
                          </td>

                          {/* Doctor */}
                          <td className="py-3.5 px-4 font-medium text-slate-200">
                            {appt.preferred_doctor || 'Any Available'}
                          </td>

                          {/* Service */}
                          <td className="py-3.5 px-4">
                            <span className="px-2 py-0.5 rounded bg-white/5 text-[11px] text-slate-300 border border-white/10">
                              {appt.appointment_type || 'General OPD'}
                            </span>
                          </td>

                          {/* Preferred Date & Time */}
                          <td className="py-3.5 px-4">
                            <div className="font-bold text-white text-xs">{appt.preferred_date || 'Earliest'}</div>
                            <div className="text-[11px] text-teal-300">{appt.preferred_time || 'Evening'}</div>
                          </td>

                          {/* Status Badge */}
                          <td className="py-3.5 px-4">
                            <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold border uppercase tracking-wider ${badge.bg}`}>
                              {badge.label}
                            </span>
                          </td>

                          {/* Action Button */}
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedAppointment(appt);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 font-bold text-xs border border-teal-500/20 transition-colors inline-flex items-center gap-1"
                            >
                              <span>View</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card List View */}
              <div className="block lg:hidden divide-y divide-white/5">
                {filteredAppointments.map((appt) => {
                  const badge = getStatusBadge(appt.status);
                  return (
                    <div
                      key={appt.reference_id || String(appt.id)}
                      onClick={() => setSelectedAppointment(appt)}
                      className="p-4 hover:bg-white/[0.04] transition-colors cursor-pointer space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-xs text-teal-300">
                          {appt.reference_id}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider ${badge.bg}`}>
                          {badge.label}
                        </span>
                      </div>

                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-bold text-sm text-white">{appt.full_name}</h4>
                          <a
                            href={`tel:${appt.phone_number}`}
                            onClick={(e) => e.stopPropagation()}
                            className="text-xs text-teal-300 font-semibold hover:underline flex items-center gap-1 mt-0.5"
                          >
                            <Phone className="w-3 h-3" />
                            <span>{appt.phone_number}</span>
                          </a>
                        </div>
                        <span className="text-[10px] text-slate-400">
                          {new Date(appt.created_at || Date.now()).toLocaleDateString()}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs bg-[#0E1524] p-2.5 rounded-xl border border-white/5">
                        <div>
                          <span className="text-[10px] text-slate-400 block">Doctor</span>
                          <span className="font-semibold text-slate-200 text-xs">{appt.preferred_doctor}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 block">Schedule</span>
                          <span className="font-semibold text-white text-xs">{appt.preferred_date} • {appt.preferred_time}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-slate-400">
                          Type: <strong className="text-slate-300">{appt.appointment_type}</strong>
                        </span>
                        <span className="text-xs font-bold text-teal-400 flex items-center gap-1">
                          <span>Manage</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Appointment Detail & Status Management Modal */}
      <AppointmentDetailModal
        appointment={selectedAppointment}
        isOpen={Boolean(selectedAppointment)}
        onClose={() => setSelectedAppointment(null)}
        onStatusUpdated={handleUpdateStatusInList}
      />
    </div>
  );
};
