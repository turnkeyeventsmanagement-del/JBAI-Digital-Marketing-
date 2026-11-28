import React, { useEffect, useState } from 'react';
import { auth, googleProvider, signInWithPopup, signOut, onAuthStateChanged } from '../../lib/firebase';
import { 
  fetchAllClientsForAdmin, 
  updateClientStatus, 
  deleteClientRecord, 
  updateClientDetails, 
  fetchAllReviewsForAdmin,
  approveReview,
  rejectReview,
  addImportedReview,
  FirestoreClientRecord, 
  ReviewRecord 
} from '../../lib/clientsStore';
import { ShieldCheck, LogOut, CheckCircle2, XCircle, Trash2, Edit3, X, Lock, User, RefreshCw, MessageSquare, Star, Plus } from 'lucide-react';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({ isOpen, onClose }) => {
  const [user, setUser] = useState(auth.currentUser);
  const [clients, setClients] = useState<FirestoreClientRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingClient, setEditingClient] = useState<FirestoreClientRecord | null>(null);
  const [selectedClientForReviews, setSelectedClientForReviews] = useState<FirestoreClientRecord | null>(null);
  const [clientReviews, setClientReviews] = useState<ReviewRecord[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const [importedReview, setImportedReview] = useState({ authorName: '', rating: 5, reviewText: '', source: 'ActivityKidz' });
  const [importing, setImporting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const ADMIN_EMAIL = 'turnkeyeventsmanagement@gmail.com';

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u && u.email === ADMIN_EMAIL) {
        loadAllClients();
      }
    });
    return () => unsubscribe();
  }, []);

  const loadAllClients = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await fetchAllClientsForAdmin();
      setClients(data);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load client records.');
    } finally {
      setLoading(false);
    }
  };

  const loadClientReviews = async (clientId: string) => {
    setLoadingReviews(true);
    setErrorMsg(null);
    try {
      const revs = await fetchAllReviewsForAdmin(clientId);
      setClientReviews(revs);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load reviews.');
    } finally {
      setLoadingReviews(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMsg(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      setErrorMsg(err.message || 'Google sign-in failed.');
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setClients([]);
    setSelectedClientForReviews(null);
  };

  const handleStatusChange = async (clientId: string, newStatus: 'approved' | 'rejected' | 'pending') => {
    try {
      await updateClientStatus(clientId, newStatus);
      loadAllClients();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update status.');
    }
  };

  const handleDelete = async (clientId: string) => {
    if (!window.confirm('Are you sure you want to delete this client record?')) return;
    try {
      await deleteClientRecord(clientId);
      loadAllClients();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete client.');
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingClient || !editingClient.id) return;
    try {
      await updateClientDetails(editingClient.id, {
        businessName: editingClient.businessName,
        businessCategory: editingClient.businessCategory,
        location: editingClient.location,
        aboutBusiness: editingClient.aboutBusiness,
        pricing: editingClient.pricing
      });
      setEditingClient(null);
      loadAllClients();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save edits.');
    }
  };

  const handleApproveReview = async (review: ReviewRecord) => {
    if (!selectedClientForReviews) return;
    try {
      await approveReview(selectedClientForReviews.id, review.id, review.rating);
      loadClientReviews(selectedClientForReviews.id);
      loadAllClients();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to approve review.');
    }
  };

  const handleRejectReview = async (reviewId: string) => {
    if (!selectedClientForReviews) return;
    try {
      await rejectReview(selectedClientForReviews.id, reviewId);
      loadClientReviews(selectedClientForReviews.id);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to reject review.');
    }
  };

  const handleAddImported = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClientForReviews) return;
    setImporting(true);
    setErrorMsg(null);
    try {
      await addImportedReview(selectedClientForReviews.id, importedReview);
      setImportedReview({ authorName: '', rating: 5, reviewText: '', source: 'ActivityKidz' });
      loadClientReviews(selectedClientForReviews.id);
      loadAllClients();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to add imported review.');
    } finally {
      setImporting(false);
    }
  };

  if (!isOpen) return null;

  const isAdmin = user && user.email === ADMIN_EMAIL;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto text-left">
      <div className="relative w-full max-w-4xl bg-[#0A1128] border-2 border-amber-400 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">Admin Dashboard & Moderation</h3>
              <p className="text-xs text-slate-400">Authorized Access: {ADMIN_EMAIL}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs">
            {errorMsg}
          </div>
        )}

        {/* Auth State */}
        {user && user.email !== ADMIN_EMAIL ? (
          <div className="py-12 text-center space-y-4">
            <Lock className="w-12 h-12 text-rose-500 mx-auto" />
            <h4 className="text-base font-bold text-white">Access denied. Sign out and choose another account</h4>
            <p className="text-xs text-slate-400">Signed in as: {user.email}</p>
            <button
              type="button"
              onClick={handleLogout}
              className="px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs shadow-lg transition-all cursor-pointer"
            >
              Sign out
            </button>
          </div>
        ) : !isAdmin ? (
          <div className="py-12 text-center space-y-4">
            <Lock className="w-12 h-12 text-amber-400 mx-auto" />
            <h4 className="text-base font-bold text-white">Admin Authentication Required</h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Please sign in with Google using the authorized administrator account ({ADMIN_EMAIL}) to approve, edit, or delete client submissions and moderate customer reviews.
            </p>
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="px-6 py-3 rounded-2xl bg-[#FFD700] hover:bg-[#ffc800] text-slate-950 font-extrabold text-xs shadow-lg transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <User className="w-4 h-4" />
              <span>Sign in with Google</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-[#070B19] p-4 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Logged in as <strong>{user.email}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={loadAllClients}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refresh</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer border border-rose-500/30"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {/* Edit Client Modal / Form */}
            {editingClient && (
              <form onSubmit={handleSaveEdit} className="p-6 rounded-3xl bg-[#070B19] border-2 border-amber-400 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-amber-300">Edit Client: {editingClient.businessName}</h4>
                  <button type="button" onClick={() => setEditingClient(null)} className="text-slate-400 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-slate-400 block mb-1">Business Name</label>
                    <input
                      type="text"
                      value={editingClient.businessName}
                      onChange={(e) => setEditingClient({ ...editingClient, businessName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Category</label>
                    <input
                      type="text"
                      value={editingClient.businessCategory}
                      onChange={(e) => setEditingClient({ ...editingClient, businessCategory: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-slate-400 block mb-1">Location</label>
                    <input
                      type="text"
                      value={editingClient.location}
                      onChange={(e) => setEditingClient({ ...editingClient, location: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-slate-400 block mb-1">About Business</label>
                    <textarea
                      value={editingClient.aboutBusiness}
                      onChange={(e) => setEditingClient({ ...editingClient, aboutBusiness: e.target.value })}
                      rows={4}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingClient(null)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}

            {/* Selected Client Reviews Moderation View */}
            {selectedClientForReviews && (
              <div className="p-6 rounded-3xl bg-[#070B19] border-2 border-purple-500 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <h4 className="text-sm font-bold text-purple-300">Moderate Reviews: {selectedClientForReviews.businessName}</h4>
                    <p className="text-[11px] text-slate-400">Approve pending reviews or add imported reviews with source label.</p>
                  </div>
                  <button type="button" onClick={() => setSelectedClientForReviews(null)} className="text-slate-400 hover:text-white cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Add Imported Review Form */}
                <form onSubmit={handleAddImported} className="p-4 rounded-2xl bg-[#0A1128] border border-slate-800 space-y-3">
                  <span className="text-xs font-bold text-amber-400 block">Add Imported Review (e.g. ActivityKidz)</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <label className="text-slate-400 block mb-1">Author Name *</label>
                      <input
                        type="text"
                        required
                        value={importedReview.authorName}
                        onChange={(e) => setImportedReview({ ...importedReview, authorName: e.target.value })}
                        placeholder="Author name"
                        className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">Source Label *</label>
                      <input
                        type="text"
                        required
                        value={importedReview.source}
                        onChange={(e) => setImportedReview({ ...importedReview, source: e.target.value })}
                        placeholder="e.g. ActivityKidz"
                        className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">Rating (1-5)</label>
                      <select
                        value={importedReview.rating}
                        onChange={(e) => setImportedReview({ ...importedReview, rating: Number(e.target.value) })}
                        className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                      >
                        {[5, 4, 3, 2, 1].map((r) => (
                          <option key={r} value={r}>{r} Stars</option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-3">
                      <label className="text-slate-400 block mb-1">Review Text *</label>
                      <textarea
                        required
                        rows={2}
                        maxLength={600}
                        value={importedReview.reviewText}
                        onChange={(e) => setImportedReview({ ...importedReview, reviewText: e.target.value })}
                        placeholder="Review text..."
                        className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={importing}
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{importing ? 'Adding...' : 'Add Imported Review'}</span>
                  </button>
                </form>

                {/* Pending & All Reviews List */}
                <div className="space-y-3">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Pending & All Reviews for this Client ({clientReviews.length})
                  </h5>
                  {loadingReviews ? (
                    <div className="py-4 text-center text-slate-400 text-xs">Loading reviews...</div>
                  ) : clientReviews.length === 0 ? (
                    <div className="py-4 text-center text-slate-400 text-xs">No reviews submitted yet.</div>
                  ) : (
                    <div className="space-y-2">
                      {clientReviews.map((rev) => (
                        <div key={rev.id} className="p-3 rounded-xl bg-[#0A1128] border border-slate-800 flex items-center justify-between gap-4 text-xs">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-white">{rev.authorName}</span>
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                rev.status === 'approved' ? 'bg-emerald-500/20 text-emerald-300' :
                                rev.status === 'rejected' ? 'bg-rose-500/20 text-rose-300' :
                                'bg-amber-500/20 text-amber-300'
                              }`}>
                                {rev.status}
                              </span>
                              {rev.source && (
                                <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px]">
                                  Source: {rev.source}
                                </span>
                              )}
                            </div>
                            <p className="text-slate-300">{rev.reviewText}</p>
                            <span className="text-[10px] text-slate-500">Rating: {rev.rating} / 5</span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {rev.status !== 'approved' && (
                              <button
                                type="button"
                                onClick={() => handleApproveReview(rev)}
                                className="px-3 py-1 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs cursor-pointer"
                              >
                                Approve
                              </button>
                            )}
                            {rev.status !== 'rejected' && (
                              <button
                                type="button"
                                onClick={() => handleRejectReview(rev.id)}
                                className="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 font-bold text-xs border border-rose-500/30 cursor-pointer"
                              >
                                Reject
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Clients List */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                All Client Submissions ({clients.length})
              </h4>

              {loading ? (
                <div className="py-8 text-center text-slate-400 text-xs">Loading submissions...</div>
              ) : clients.length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-xs">No client submissions found in Firestore.</div>
              ) : (
                <div className="space-y-3">
                  {clients.map((client) => (
                    <div
                      key={client.id}
                      className="p-4 rounded-2xl bg-[#070B19] border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-sm">{client.businessName}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            client.status === 'approved' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                            client.status === 'rejected' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                            'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}>
                            {client.status}
                          </span>
                        </div>
                        <p className="text-slate-400 text-[11px]">
                          {client.businessCategory} • {client.location} • Submitted: {new Date(client.createdAt).toLocaleDateString('en-IN')}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        {client.status !== 'approved' && (
                          <button
                            type="button"
                            onClick={() => handleStatusChange(client.id, 'approved')}
                            className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                        )}
                        {client.status !== 'rejected' && (
                          <button
                            type="button"
                            onClick={() => handleStatusChange(client.id, 'rejected')}
                            className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-bold flex items-center gap-1 cursor-pointer border border-amber-500/30"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedClientForReviews(client);
                            loadClientReviews(client.id);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Reviews</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingClient(client)}
                          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(client.id)}
                          className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
