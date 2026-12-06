(function () {
  "use strict";

  var STORAGE_KEY = "chronad.mockups.v1";
  var apps = [
    {
      id: "wa",
      name: "WhatsApp",
      mark: "W",
      category: "Pesan",
      kind: "chat",
      fields: [
        { key: "person", label: "Nama kontak", value: "Nara" },
        { key: "content", label: "Pesan", value: "Kamu sudah sampai?", multiline: true },
        { key: "time", label: "Waktu", value: "09.41" },
        { key: "direction", label: "Arah pesan", value: "contact", type: "select" }
      ]
    },
    {
      id: "imessage",
      name: "iMessage",
      mark: "iM",
      category: "Pesan",
      kind: "chat",
      fields: [
        { key: "person", label: "Nama kontak", value: "Alya" },
        { key: "content", label: "Pesan", value: "Sampai ketemu nanti ya!", multiline: true },
        { key: "time", label: "Waktu", value: "09.41" },
        { key: "direction", label: "Arah pesan", value: "contact", type: "select" }
      ]
    },
    {
      id: "gmail",
      name: "Gmail",
      mark: "M",
      category: "Email",
      kind: "email",
      fields: [
        { key: "person", label: "Nama pengirim", value: "Alya Putri" },
        { key: "headline", label: "Subjek", value: "Re: Rencana akhir pekan" },
        { key: "content", label: "Isi email", value: "Hai! Jadi berangkat hari Sabtu? Kabari aku, ya.", multiline: true },
        { key: "time", label: "Waktu", value: "09.41" }
      ]
    },
    {
      id: "instagram",
      name: "Instagram",
      mark: "IG",
      category: "Sosial",
      kind: "social",
      fields: [
        { key: "person", label: "Nama akun", value: "nara.putri" },
        { key: "headline", label: "Jenis konten", value: "Postingan" },
        { key: "content", label: "Caption", value: "Hari yang sederhana, tapi selalu ingin diingat ✨", multiline: true },
        { key: "time", label: "Waktu", value: "2 jam lalu" }
      ]
    },
    {
      id: "tiktok",
      name: "TikTok",
      mark: "♪",
      category: "Video",
      kind: "social",
      fields: [
        { key: "person", label: "Nama akun", value: "@nara.putri" },
        { key: "headline", label: "Audio", value: "original sound — nara" },
        { key: "content", label: "Caption video", value: "POV: akhirnya bisa liburan bareng 🌤️", multiline: true },
        { key: "time", label: "Waktu", value: "2 jam lalu" }
      ]
    },
    {
      id: "x",
      name: "X",
      mark: "X",
      category: "Sosial",
      kind: "social",
      fields: [
        { key: "person", label: "Nama / username", value: "Nara · @naraputri" },
        { key: "headline", label: "Keterangan", value: "Postingan" },
        { key: "content", label: "Teks post", value: "Kadang hal kecil justru jadi cerita favorit.", multiline: true },
        { key: "time", label: "Waktu", value: "09.41" }
      ]
    },
    {
      id: "bereal",
      name: "BeReal",
      mark: "Be",
      category: "Sosial",
      kind: "social",
      fields: [
        { key: "person", label: "Nama akun", value: "Nara Putri" },
        { key: "headline", label: "Tempat / momen", value: "Hari ini bersama teman" },
        { key: "content", label: "Caption", value: "Akhirnya bisa kumpul lagi 🫶", multiline: true },
        { key: "time", label: "Waktu", value: "21.04" }
      ]
    },
    {
      id: "youtube",
      name: "YouTube",
      mark: "▶",
      category: "Video",
      kind: "social",
      fields: [
        { key: "person", label: "Nama channel", value: "Nara Putri" },
        { key: "headline", label: "Judul video", value: "A day in my life ✨" },
        { key: "content", label: "Deskripsi", value: "Sedikit potongan hari yang menyenangkan. Terima kasih sudah menonton!", multiline: true },
        { key: "time", label: "Waktu", value: "2 jam lalu" }
      ]
    }
  ];

  var homeScreen = document.getElementById("home-screen");
  var editorScreen = document.getElementById("editor-screen");
  var appGrid = document.getElementById("app-grid");
  var form = document.getElementById("template-form");
  var formFields = document.getElementById("form-fields");
  var mockup = document.getElementById("mockup");
  var saveStatus = document.getElementById("save-status");
  var storageWarning = document.getElementById("storage-warning");
  var currentApp = null;
  var currentValues = {};
  var drafts = {};
  var storageIssue = "";
  var conversations = [];
  var posts = [];
  var currentChatId = null;
  var showNewChatForm = false;
  var isCreatingPost = false;
  var pendingPostImage = "";
  var nativeApp = document.getElementById("native-app");

  function makeButton(text, className, onClick, label) {
    var button = makeElement("button", className, text);
    button.type = "button";
    if (label) button.setAttribute("aria-label", label);
    button.addEventListener("click", onClick);
    return button;
  }

  function makeDefaultConversations() {
    return [
      {
        id: "nara",
        name: currentValues.person || "Nara",
        messages: [{ text: currentValues.content || "", direction: currentValues.direction || "contact", time: currentValues.time }]
      },
      {
        id: "alya",
        name: "Alya",
        messages: [{ text: "Nanti aku kirim fotonya ya 🫶", direction: "contact", time: "09.18" }]
      },
      {
        id: "dimas",
        name: "Dimas",
        messages: [{ text: "Oke, sampai ketemu!", direction: "me", time: "09.05" }]
      }
    ];
  }

  function loadConversations(saved) {
    if (!saved || !Array.isArray(saved.conversations)) return makeDefaultConversations();
    return saved.conversations.filter(function (chat) {
      return chat && typeof chat.id === "string" && typeof chat.name === "string" && Array.isArray(chat.messages);
    });
  }

  function loadPosts(saved) {
    if (saved && Array.isArray(saved.posts)) {
      return saved.posts.filter(function (post) {
        return post && typeof post.caption === "string" && typeof post.person === "string";
      });
    }
    return [{
      id: "first-post",
      person: currentValues.person || "nara.putri",
      caption: currentValues.content || "",
      time: currentValues.time || "Baru saja",
      image: ""
    }];
  }

  function persistCurrentApp() {
    if (!currentApp) return false;
    drafts[currentApp.id] = Object.assign({}, drafts[currentApp.id] || {}, currentValues, {
      conversations: conversations,
      posts: posts
    });
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
      storageIssue = "";
      saveStatus.textContent = "Perubahan tersimpan di perangkat ini.";
      saveStatus.classList.remove("is-error");
      return true;
    } catch (error) {
      saveStatus.textContent = "Perubahan tidak dapat disimpan. Periksa ruang penyimpanan browser.";
      saveStatus.classList.add("is-error");
      console.error("Gagal menyimpan mockup:", error);
      return false;
    }
  }

  function readImage(file) {
    return new Promise(function (resolve, reject) {
      if (!file || file.type.indexOf("image/") !== 0) {
        reject(new Error("Pilih file gambar yang valid."));
        return;
      }
      if (file.size > 12 * 1024 * 1024) {
        reject(new Error("Ukuran gambar maksimal 12 MB."));
        return;
      }

      var reader = new FileReader();
      reader.onerror = function () {
        reject(new Error("Gambar tidak dapat dibaca."));
      };
      reader.onload = function () {
        var image = new Image();
        image.onerror = function () {
          reject(new Error("Format gambar ini tidak dapat dibuka."));
        };
        image.onload = function () {
          var scale = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight));
          var canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
          var context = canvas.getContext("2d");
          if (!context) {
            reject(new Error("Browser tidak dapat memproses gambar."));
            return;
          }
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function setImagePicker(input, onImage) {
    input.addEventListener("change", function () {
      var file = input.files && input.files[0];
      if (!file) return;
      readImage(file).then(onImage).catch(function (error) {
        saveStatus.textContent = error.message;
        saveStatus.classList.add("is-error");
      });
    });
  }

  function makeImage(data, className, alt) {
    var image = makeElement("img", className);
    image.src = data;
    image.alt = alt;
    image.loading = "lazy";
    return image;
  }

  function renderChatList() {
    nativeApp.className = "native-app native-chat";
    var header = makeElement("header", "native-header");
    var heading = makeElement("div", "native-header-copy");
    heading.appendChild(makeElement("p", "native-eyebrow", "CHATS"));
    heading.appendChild(makeElement("h2", "", "WhatsApp"));
    header.appendChild(heading);
    header.appendChild(makeButton("+", "native-action-button", function () {
      showNewChatForm = !showNewChatForm;
      renderNativeApp();
    }, "Buat chat baru"));
    nativeApp.replaceChildren(header);

    var search = makeElement("div", "native-search", "⌕  Cari");
    nativeApp.appendChild(search);
    if (showNewChatForm) {
      var newChat = makeElement("form", "native-compose-card");
      newChat.appendChild(makeElement("h3", "", "Chat baru"));
      var nameInput = makeElement("input", "native-input");
      nameInput.type = "text";
      nameInput.name = "contact";
      nameInput.placeholder = "Nama kontak";
      nameInput.maxLength = 60;
      nameInput.required = true;
      nameInput.setAttribute("aria-label", "Nama kontak");
      newChat.appendChild(nameInput);
      var actions = makeElement("div", "native-compose-actions");
      actions.appendChild(makeButton("Batal", "native-secondary-button", function () {
        showNewChatForm = false;
        renderNativeApp();
      }));
      var create = makeElement("button", "native-send-button", "Mulai chat");
      create.type = "submit";
      actions.appendChild(create);
      newChat.appendChild(actions);
      newChat.addEventListener("submit", function (event) {
        event.preventDefault();
        var name = nameInput.value.trim();
        if (!name) return;
        var chat = { id: "chat-" + Date.now(), name: name, messages: [] };
        conversations.unshift(chat);
        currentChatId = chat.id;
        showNewChatForm = false;
        persistCurrentApp();
        renderNativeApp();
      });
      nativeApp.appendChild(newChat);
      nameInput.focus();
    }

    var list = makeElement("div", "native-chat-list");
    conversations.forEach(function (chat) {
      var latest = chat.messages[chat.messages.length - 1];
      var row = makeButton("", "native-chat-row", function () {
        currentChatId = chat.id;
        renderNativeApp();
      }, "Buka chat dengan " + chat.name);
      var avatar = makeElement("span", "native-avatar", (chat.name || "?").charAt(0).toUpperCase());
      var details = makeElement("span", "native-chat-details");
      details.appendChild(makeElement("strong", "", chat.name));
      details.appendChild(makeElement("span", "", latest ? (latest.image ? "📷 Foto" : latest.text) : "Mulai percakapan"));
      row.appendChild(avatar);
      row.appendChild(details);
      row.appendChild(makeElement("span", "native-chat-time", latest ? (latest.time || "") : ""));
      list.appendChild(row);
    });
    nativeApp.appendChild(list);
    nativeApp.appendChild(makeElement("nav", "native-tabbar", "◉　Chat　　 ◌　Pembaruan　　 ☎　Panggilan　　 ⚙　Setelan"));
  }

  function renderConversation(chat) {
    nativeApp.className = "native-app native-chat";
    var header = makeElement("header", "native-header native-conversation-header");
    header.appendChild(makeButton("‹", "native-back-button", function () {
      currentChatId = null;
      renderNativeApp();
    }, "Kembali ke daftar chat"));
    header.appendChild(makeElement("span", "native-avatar small", (chat.name || "?").charAt(0).toUpperCase()));
    var title = makeElement("div", "native-header-copy");
    title.appendChild(makeElement("h2", "", chat.name));
    title.appendChild(makeElement("p", "native-online", "terakhir dilihat baru saja"));
    header.appendChild(title);
    header.appendChild(makeElement("span", "native-call-actions", "⌕　☎"));
    nativeApp.replaceChildren(header);

    var thread = makeElement("div", "native-thread");
    thread.appendChild(makeElement("span", "native-date-pill", "HARI INI"));
    chat.messages.forEach(function (message) {
      var bubble = makeElement("div", "native-message " + (message.direction === "me" ? "outgoing" : ""));
      if (message.image) bubble.appendChild(makeImage(message.image, "native-message-image", "Gambar dalam pesan"));
      if (message.text) bubble.appendChild(makeElement("span", "native-message-text", message.text));
      bubble.appendChild(makeElement("time", "native-message-time", message.time || "09.41"));
      thread.appendChild(bubble);
    });
    nativeApp.appendChild(thread);

    var composer = makeElement("form", "native-message-composer");
    var picker = makeElement("input", "visually-hidden");
    picker.type = "file";
    picker.accept = "image/*";
    picker.setAttribute("aria-label", "Pilih gambar untuk dikirim");
    composer.appendChild(picker);
    composer.appendChild(makeButton("+", "native-attach-button", function () {
      picker.click();
    }, "Lampirkan gambar"));
    var messageInput = makeElement("input", "native-input message-input");
    messageInput.name = "message";
    messageInput.placeholder = "Ketik pesan";
    messageInput.maxLength = 500;
    messageInput.setAttribute("aria-label", "Ketik pesan");
    composer.appendChild(messageInput);
    var send = makeElement("button", "native-send-button", "➤");
    send.type = "submit";
    send.setAttribute("aria-label", "Kirim pesan");
    composer.appendChild(send);
    composer.addEventListener("submit", function (event) {
      event.preventDefault();
      var text = messageInput.value.trim();
      if (!text) return;
      chat.messages.push({ text: text, direction: "me", time: currentValues.time || "09.41" });
      persistCurrentApp();
      renderNativeApp();
    });
    setImagePicker(picker, function (imageData) {
      chat.messages.push({ image: imageData, direction: "me", time: currentValues.time || "09.41" });
      persistCurrentApp();
      renderNativeApp();
    });
    nativeApp.appendChild(composer);
  }

  function renderSocialFeed() {
    var isTikTok = currentApp.id === "tiktok";
    nativeApp.className = "native-app " + (isTikTok ? "native-tiktok" : "native-social");
    var header = makeElement("header", "native-header social-header");
    if (isTikTok) {
      header.appendChild(makeElement("span", "native-feed-tab", "Mengikuti"));
      header.appendChild(makeElement("span", "native-feed-tab active", "Untuk Anda"));
      header.appendChild(makeElement("span", "native-search-icon", "⌕"));
    } else {
      header.appendChild(makeElement("h2", "", currentApp.name));
      header.appendChild(makeButton("+", "native-action-button", function () {
        isCreatingPost = !isCreatingPost;
        pendingPostImage = "";
        renderNativeApp();
      }, "Buat postingan"));
    }
    nativeApp.replaceChildren(header);

    if (isCreatingPost) {
      var compose = makeElement("form", "native-compose-card social-compose");
      compose.appendChild(makeElement("h3", "", "Buat postingan"));
      var caption = makeElement("textarea", "native-input");
      caption.name = "caption";
      caption.placeholder = "Tulis caption...";
      caption.maxLength = 400;
      caption.value = currentValues.content || "";
      caption.setAttribute("aria-label", "Caption postingan");
      compose.appendChild(caption);
      var imageInput = makeElement("input", "visually-hidden");
      imageInput.type = "file";
      imageInput.accept = "image/*";
      imageInput.setAttribute("aria-label", "Pilih gambar untuk postingan");
      compose.appendChild(imageInput);
      compose.appendChild(makeButton("＋ Tambahkan foto", "native-secondary-button", function () {
        imageInput.click();
      }));
      var imagePreview = makeElement("div", "native-upload-preview");
      if (pendingPostImage) imagePreview.appendChild(makeImage(pendingPostImage, "", "Pratinjau gambar"));
      compose.appendChild(imagePreview);
      setImagePicker(imageInput, function (imageData) {
        pendingPostImage = imageData;
        renderNativeApp();
      });
      var actions = makeElement("div", "native-compose-actions");
      actions.appendChild(makeButton("Batal", "native-secondary-button", function () {
        isCreatingPost = false;
        pendingPostImage = "";
        renderNativeApp();
      }));
      var publish = makeElement("button", "native-send-button", "Bagikan");
      publish.type = "submit";
      actions.appendChild(publish);
      compose.appendChild(actions);
      compose.addEventListener("submit", function (event) {
        event.preventDefault();
        var text = caption.value.trim();
        if (!text && !pendingPostImage) {
          caption.setCustomValidity("Tambahkan caption atau gambar terlebih dahulu.");
          caption.reportValidity();
          return;
        }
        posts.unshift({
          id: "post-" + Date.now(),
          person: currentValues.person || "nara.putri",
          caption: text,
          time: "Baru saja",
          image: pendingPostImage
        });
        currentValues.content = text;
        isCreatingPost = false;
        pendingPostImage = "";
        persistCurrentApp();
        renderNativeApp();
      });
      nativeApp.appendChild(compose);
    }

    var feed = makeElement("div", "native-feed");
    posts.forEach(function (post) {
      var card = makeElement("article", "native-post");
      var user = makeElement("div", "native-post-user");
      user.appendChild(makeElement("span", "native-avatar small", (post.person || "?").charAt(0).toUpperCase()));
      var userDetails = makeElement("div", "");
      userDetails.appendChild(makeElement("strong", "", post.person));
      userDetails.appendChild(makeElement("span", "native-chat-time", post.time || "Baru saja"));
      user.appendChild(userDetails);
      card.appendChild(user);
      var media = makeElement("div", "native-post-media");
      if (post.image) media.appendChild(makeImage(post.image, "", "Gambar postingan"));
      else media.appendChild(makeElement("span", "native-media-placeholder", isTikTok ? "♪　Video / foto mockup" : "Foto mockup"));
      card.appendChild(media);
      var actions = makeElement("div", "native-post-actions", "♡　♡　↗");
      card.appendChild(actions);
      if (post.caption) {
        var captionLine = makeElement("p", "native-post-caption");
        captionLine.appendChild(makeElement("strong", "", post.person + " "));
        captionLine.appendChild(makeElement("span", "", post.caption));
        card.appendChild(captionLine);
      }
      feed.appendChild(card);
    });
    nativeApp.appendChild(feed);
    nativeApp.appendChild(makeButton("＋", "native-create-fab", function () {
      isCreatingPost = !isCreatingPost;
      pendingPostImage = "";
      renderNativeApp();
    }, "Buat postingan baru"));
    nativeApp.appendChild(makeElement("nav", "native-tabbar", isTikTok ? "⌂　Beranda　　 ♧　Teman　　 ＋　　 ▢　Kotak masuk　　 ◉　Profil" : "⌂　Beranda　　 ⌕　Cari　　 ＋　Buat　　 ♡　Aktivitas　　 ◉　Profil"));
  }

  function renderNativeApp() {
    if (!currentApp || currentApp.kind === "email") return;
    if (currentApp.kind === "chat") {
      var selectedChat = conversations.filter(function (chat) {
        return chat.id === currentChatId;
      })[0];
      if (selectedChat) renderConversation(selectedChat);
      else renderChatList();
      return;
    }
    renderSocialFeed();
  }

  function readDrafts() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Format draft bukan objek.");
      }
      return parsed;
    } catch (error) {
      storageIssue = "Draft lokal tidak dapat dibaca. Draft baru tetap bisa dibuat.";
      console.error("Gagal membaca draft mockup:", error);
      return {};
    }
  }

  function makeElement(tag, className, text) {
    var element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function appClass(app) {
    return "app-" + app.id;
  }

  function makeAppTile(app) {
    var button = makeElement("button", "app-tile");
    button.type = "button";
    button.setAttribute("aria-label", "Buka template " + app.name);

    var icon = makeElement("span", "app-icon " + appClass(app), app.mark);
    icon.setAttribute("aria-hidden", "true");
    button.appendChild(icon);
    button.appendChild(makeElement("span", "app-name", app.name));
    button.appendChild(makeElement("span", "app-category", app.category));
    button.addEventListener("click", function () {
      openEditor(app);
    });
    return button;
  }

  function makeField(field) {
    var wrapper = makeElement("div", "field");
    var id = "field-" + field.key;
    var label = makeElement("label", "", field.label);
    label.htmlFor = id;
    wrapper.appendChild(label);

    var input;
    if (field.type === "select") {
      input = document.createElement("select");
      [
        ["contact", "Dari kontak"],
        ["me", "Dari saya"]
      ].forEach(function (optionData) {
        var option = makeElement("option", "", optionData[1]);
        option.value = optionData[0];
        input.appendChild(option);
      });
    } else if (field.multiline) {
      input = document.createElement("textarea");
      input.maxLength = 600;
    } else {
      input = document.createElement("input");
      input.type = "text";
      input.maxLength = field.key === "time" ? 40 : 100;
    }

    input.id = id;
    input.name = field.key;
    input.value = currentValues[field.key] || "";
    input.autocomplete = "off";
    input.addEventListener("input", function () {
      currentValues[field.key] = input.value;
      renderPreview();
      saveStatus.textContent = "";
      saveStatus.classList.remove("is-error");
    });
    wrapper.appendChild(input);
    return wrapper;
  }

  function buildPreviewHeader() {
    var header = makeElement("div", "mockup-top");
    var icon = makeElement("span", "mockup-brand-icon " + appClass(currentApp), currentApp.mark);
    icon.setAttribute("aria-hidden", "true");
    header.appendChild(icon);
    header.appendChild(makeElement("span", "mockup-brand-name", currentApp.name));
    header.appendChild(makeElement("span", "mockup-time", currentValues.time));
    return header;
  }

  function addSocialUser(container) {
    var user = makeElement("div", "mockup-user");
    var avatar = makeElement("span", "mockup-avatar", (currentValues.person || "?").trim().charAt(0).toUpperCase());
    avatar.setAttribute("aria-hidden", "true");
    var details = makeElement("div");
    details.appendChild(makeElement("div", "mockup-user-name", currentValues.person));
    details.appendChild(makeElement("div", "mockup-user-subtitle", currentValues.headline));
    user.appendChild(avatar);
    user.appendChild(details);
    container.appendChild(user);
  }

  function renderPreview() {
    if (!currentApp) return;
    mockup.className = "mockup is-" + currentApp.kind;
    mockup.dataset.app = currentApp.id;
    mockup.replaceChildren(buildPreviewHeader());

    var content = makeElement("div", "mockup-content");
    if (currentApp.kind === "chat") {
      content.appendChild(makeElement("div", "chat-name", currentValues.person));
      var bubble = makeElement("div", "chat-bubble", currentValues.content);
      if (currentValues.direction === "me") bubble.classList.add("is-outgoing");
      content.appendChild(bubble);
      content.appendChild(makeElement("div", "chat-time", currentValues.time));
    } else {
      addSocialUser(content);
      if (currentApp.kind === "email") {
        content.appendChild(makeElement("h3", "mockup-headline", currentValues.headline));
        content.appendChild(makeElement("p", "mockup-body", currentValues.content));
        content.appendChild(makeElement("div", "mockup-footnote", "Mockup email • " + currentValues.time));
      } else {
        content.appendChild(makeElement("p", "mockup-body", currentValues.content));
        content.appendChild(makeElement("div", "social-placeholder", "Area foto / video"));
        content.appendChild(makeElement("div", "mockup-footnote", currentValues.time + " • Mockup fiksi"));
      }
    }
    mockup.appendChild(content);
  }

  function openEditor(app) {
    currentApp = app;
    var saved = drafts[app.id];
    currentValues = {};
    app.fields.forEach(function (field) {
      var savedValue = saved && saved[field.key];
      currentValues[field.key] = typeof savedValue === "string" ? savedValue : field.value;
    });
    conversations = app.kind === "chat" ? loadConversations(saved) : [];
    posts = app.kind === "social" ? loadPosts(saved) : [];
    currentChatId = null;
    showNewChatForm = false;
    isCreatingPost = false;
    pendingPostImage = "";

    document.getElementById("editor-title").textContent = app.name;
    var selectedIcon = document.getElementById("selected-app-icon");
    selectedIcon.className = "selected-app-icon " + appClass(app);
    selectedIcon.textContent = app.mark;
    formFields.replaceChildren();
    app.fields.forEach(function (field) {
      formFields.appendChild(makeField(field));
    });

    saveStatus.textContent = storageIssue;
    saveStatus.classList.toggle("is-error", Boolean(storageIssue));
    editorScreen.classList.toggle("is-native", app.kind !== "email");
    document.getElementById("app-experience").hidden = app.kind === "email";
    homeScreen.hidden = true;
    editorScreen.hidden = false;
    renderPreview();
    renderNativeApp();
    document.getElementById("back-button").focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeEditor() {
    editorScreen.hidden = true;
    homeScreen.hidden = false;
    editorScreen.classList.remove("is-native");
    currentApp = null;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function saveDraft(event) {
    event.preventDefault();
    if (!currentApp) return;

    var values = {};
    currentApp.fields.forEach(function (field) {
      var control = form.elements.namedItem(field.key);
      values[field.key] = control.value;
    });
    currentValues = values;
    persistCurrentApp();
    renderPreview();
    renderNativeApp();
  }

  function resetDraft() {
    if (!currentApp) return;
    currentValues = {};
    currentApp.fields.forEach(function (field) {
      currentValues[field.key] = field.value;
      var control = form.elements.namedItem(field.key);
      control.value = field.value;
    });
    saveStatus.textContent = "Contoh awal dipulihkan. Tekan Simpan draft untuk menyimpannya.";
    saveStatus.classList.remove("is-error");
    renderPreview();
    renderNativeApp();
  }

  drafts = readDrafts();
  apps.forEach(function (app) {
    appGrid.appendChild(makeAppTile(app));
  });
  if (storageIssue) {
    storageWarning.hidden = false;
    storageWarning.textContent = storageIssue;
  }

  document.getElementById("back-button").addEventListener("click", closeEditor);
  document.getElementById("reset-button").addEventListener("click", resetDraft);
  form.addEventListener("submit", saveDraft);
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !editorScreen.hidden) closeEditor();
  });

  function updateClock() {
    document.getElementById("status-time").textContent = new Intl.DateTimeFormat("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).format(new Date());
  }

  updateClock();
  window.setInterval(updateClock, 30000);
})();
