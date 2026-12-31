function getActiveTasks(priorityTasks) {
  return priorityTasks.filter((task) => task.status !== "Selesai");
}

function getTopTask(priorityTasks) {
  const activeTasks = getActiveTasks(priorityTasks);
  return activeTasks.length > 0 ? activeTasks[0] : null;
}

function getUrgencyReason(task) {
  if (!task) return "";

  if (task.daysLeft < 0) {
    return "tugas ini sudah melewati deadline sehingga perlu segera ditangani.";
  }

  if (task.daysLeft === 0) {
    return "deadline tugas ini adalah hari ini sehingga perlu menjadi fokus utama.";
  }

  if (task.daysLeft <= 3) {
    return "deadline tugas ini sudah dekat sehingga sebaiknya dikerjakan lebih awal.";
  }

  if (task.daysLeft <= 7) {
    return "deadline tugas ini masih dalam waktu menengah, tetapi tetap perlu dicicil agar tidak menumpuk.";
  }

  return "deadline tugas ini masih cukup jauh, tetapi tetap perlu dijadwalkan agar pengerjaan lebih teratur.";
}

export function getAIInsight(priorityTasks, generatedSchedule) {
  const activeTasks = getActiveTasks(priorityTasks);
  const topTask = getTopTask(priorityTasks);

  if (!topTask) {
    return "Semua tugas sudah selesai. Gunakan waktu kosong untuk review materi, merapikan catatan, atau mempersiapkan tugas berikutnya.";
  }

  const scheduleInfo =
    generatedSchedule.length > 0
      ? `Sistem juga sudah menyusun ${generatedSchedule.length} blok jadwal belajar berdasarkan waktu kosong yang tersedia.`
      : "Kamu belum memiliki jadwal otomatis. Masukkan waktu kosong agar sistem bisa menyusun rencana belajar.";

  const otherTaskInfo =
    activeTasks.length > 1
      ? `Setelah tugas utama selesai, lanjutkan ke ${activeTasks.length - 1} tugas aktif lainnya sesuai urutan prioritas.`
      : "Saat ini hanya ada satu tugas aktif yang perlu difokuskan.";

  return `Prioritas utama saat ini adalah "${topTask.title}" dari mata kuliah ${topTask.course}. ${getUrgencyReason(
    topTask
  )} Tugas ini diprioritaskan berdasarkan deadline, tingkat kesulitan, tingkat kepentingan, estimasi waktu pengerjaan, dan status tugas. ${scheduleInfo} ${otherTaskInfo}`;
}
