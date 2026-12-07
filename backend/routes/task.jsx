app.put("/tasks/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { title, description } = req.body;
  try {
    const task = await prisma.task.update({
      where: {
        id,
      },
      data: {
        title,
        description,
      },
    });
    res.json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Update gagal",
    });
  }
});
```[cite: 13]

### Catatan Penempatan di Backend
Kode ini adalah **endpoint Express (`PUT /tasks/:id`) untuk update data pakai Prisma**, bukan kode React (`.jsx`)[cite: 13].

* Jika di `app.js` route `/tasks` sudah diarahkan ke `./routes/taskRoutes`, biasanya handler `PUT /:id` diletakkan di file route/controller yang dipakai `taskRoutes` (dan objeknya bernama `router.put("/:id", ...)` alih-alih `app.put("/tasks/:id", ...)`), atau langsung di `app.js` jika belum dipisah ke file route[cite: 8].

Di file mana route `/tasks` kamu berada saat ini (`app.js` atau `routes/taskRoutes.js`)?
