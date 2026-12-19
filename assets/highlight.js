(function () {
  "use strict";

  var C_KEYWORDS = {
    "int": 1, "float": 1, "double": 1, "char": 1, "void": 1, "bool": 1,
    "const": 1, "static": 1, "struct": 1, "enum": 1, "typedef": 1,
    "union": 1, "return": 1, "if": 1, "else": 1, "for": 1, "while": 1,
    "do": 1, "switch": 1, "case": 1, "default": 1, "break": 1,
    "continue": 1, "sizeof": 1, "unsigned": 1, "signed": 1, "long": 1,
    "short": 1, "extern": 1, "volatile": 1
  };

  var RAYLIB_WORDS = {
    "InitWindow": 1, "CloseWindow": 1, "WindowShouldClose": 1,
    "BeginDrawing": 1, "EndDrawing": 1, "ClearBackground": 1,
    "SetTargetFPS": 1, "GetFPS": 1, "GetFrameTime": 1, "GetTime": 1,
    "GetScreenWidth": 1, "GetScreenHeight": 1,
    "DrawText": 1, "DrawTextEx": 1, "MeasureText": 1, "TextFormat": 1, "TextLength": 1,
    "DrawRectangle": 1, "DrawRectangleRec": 1, "DrawRectangleLines": 1,
    "DrawRectangleLinesEx": 1, "DrawCircle": 1, "DrawCircleV": 1,
    "DrawCircleLines": 1, "DrawLine": 1, "DrawLineEx": 1, "DrawTriangle": 1,
    "DrawPixel": 1, "DrawRing": 1, "DrawFPS": 1,
    "LoadFont": 1, "UnloadFont": 1, "GetFontDefault": 1, "IsFontValid": 1,
    "IsKeyPressed": 1, "IsKeyDown": 1, "IsKeyReleased": 1, "IsKeyPressedRepeat": 1,
    "GetKeyPressed": 1, "SetExitKey": 1,
    "GetMousePosition": 1, "GetMouseX": 1, "GetMouseY": 1, "GetMouseDelta": 1, "GetMouseRay": 1,
    "IsMouseButtonPressed": 1, "IsMouseButtonDown": 1, "IsMouseButtonReleased": 1,
    "ShowCursor": 1, "HideCursor": 1, "DisableCursor": 1, "EnableCursor": 1, "IsCursorHidden": 1,
    "LoadTexture": 1, "UnloadTexture": 1, "IsTextureValid": 1,
    "DrawTexture": 1, "DrawTextureV": 1, "DrawTextureEx": 1, "DrawTexturePro": 1,
    "SetTextureFilter": 1, "GenImageColor": 1,
    "InitAudioDevice": 1, "CloseAudioDevice": 1, "IsAudioDeviceReady": 1,
    "LoadSound": 1, "UnloadSound": 1, "PlaySound": 1, "StopSound": 1, "PauseSound": 1, "ResumeSound": 1,
    "LoadMusicStream": 1, "UnloadMusicStream": 1, "PlayMusicStream": 1,
    "StopMusicStream": 1, "PauseMusicStream": 1, "ResumeMusicStream": 1,
    "UpdateMusicStream": 1, "IsMusicStreamPlaying": 1, "IsMusicStreamValid": 1,
    "SetMusicVolume": 1, "GetMusicTimePlayed": 1, "GetMusicTimeLength": 1, "SeekMusicStream": 1,
    "CheckCollisionRecs": 1, "CheckCollisionPointRec": 1, "CheckCollisionCircleRec": 1,
    "CheckCollisionPointCircle": 1, "CheckCollisionBoxes": 1, "CheckCollisionBoxSphere": 1,
    "CheckCollisionSpheres": 1, "GetCollisionRec": 1,
    "GetRandomValue": 1, "SetRandomSeed": 1,
    "Fade": 1, "ColorAlpha": 1, "TraceLog": 1, "Clamp": 1,
    "BeginMode3D": 1, "EndMode3D": 1, "BeginMode2D": 1, "EndMode2D": 1,
    "DrawCube": 1, "DrawCubeV": 1, "DrawCubeWires": 1, "DrawCubeWiresV": 1,
    "DrawSphere": 1, "DrawSphereEx": 1, "DrawSphereWires": 1,
    "DrawCylinder": 1, "DrawCylinderEx": 1, "DrawCylinderWires": 1, "DrawCylinderWiresEx": 1,
    "DrawPlane": 1, "DrawPoint3D": 1, "DrawLine3D": 1, "DrawCircle3D": 1,
    "DrawGrid": 1, "DrawGizmo": 1,
    "LoadModel": 1, "UnloadModel": 1, "IsModelValid": 1, "LoadModelFromMesh": 1,
    "DrawModel": 1, "DrawModelEx": 1, "DrawModelWires": 1, "DrawModelWiresEx": 1,
    "LoadModelAnimations": 1, "UpdateModelAnimation": 1, "UnloadModelAnimations": 1,
    "IsModelAnimationValid": 1, "GetModelBoundingBox": 1,
    "LoadMaterial": 1, "LoadModelDefault": 1, "GenMeshCube": 1, "GenMeshSphere": 1,
    "GenMeshCylinder": 1, "GenMeshPlane": 1, "GenMeshHeightmap": 1,
    "UploadMesh": 1, "UnloadMesh": 1,
    "UpdateCamera": 1, "UpdateCameraPro": 1, "GetCameraMatrix": 1,
    "GetRayCollisionBox": 1, "GetRayCollisionSphere": 1, "GetRayCollisionModel": 1,
    "GetRayCollisionMesh": 1, "GetRayCollisionTriangle": 1, "GetRayCollisionQuad": 1,
    "LoadShader": 1, "UnloadShader": 1, "GetShaderLocation": 1, "SetShaderValue": 1,
    "LoadTextureCubemap": 1, "GenTextureCubemap": 1,
    "IsGamepadAvailable": 1, "GetGamepadAxisMovement": 1, "IsGamepadButtonPressed": 1,
    "IsGamepadButtonDown": 1,
    "SaveFileData": 1, "LoadFileData": 1,
    "Vector2Add": 1, "Vector2Subtract": 1, "Vector2Length": 1, "Vector2DotProduct": 1,
    "Vector2Distance": 1, "Vector2Angle": 1, "Vector2Scale": 1, "Vector2Normalize": 1,
    "Vector3Add": 1, "Vector3Subtract": 1, "Vector3Scale": 1, "Vector3DotProduct": 1,
    "Vector3Distance": 1, "Vector3Length": 1, "Vector3Normalize": 1,
    "Vector3CrossProduct": 1, "Vector3Perpendicular": 1, "Vector3Negate": 1,
    "Vector3Lerp": 1, "Vector3Reflect": 1, "Vector3Min": 1, "Vector3Max": 1,
    "MatrixIdentity": 1, "MatrixAdd": 1, "MatrixSubtract": 1, "MatrixMultiply": 1,
    "MatrixTranslate": 1, "MatrixRotate": 1, "MatrixRotateX": 1, "MatrixRotateY": 1,
    "MatrixRotateZ": 1, "MatrixRotateXYZ": 1, "MatrixScale": 1, "MatrixInvert": 1,
    "MatrixLookAt": 1, "MatrixPerspective": 1, "MatrixOrtho": 1,
    "QuaternionIdentity": 1, "QuaternionMultiply": 1, "QuaternionLerp": 1,
    "QuaternionFromVector3ToVector3": 1, "QuaternionToMatrix": 1,
    "Vector2": 1, "Vector3": 1, "Vector4": 1, "Rectangle": 1, "Color": 1,
    "Camera3D": 1, "Camera": 1, "Camera2D": 1,
    "Texture2D": 1, "Texture": 1, "Font": 1, "Sound": 1, "Music": 1, "Image": 1,
    "Model": 1, "Mesh": 1, "Material": 1, "MaterialMap": 1, "ModelAnimation": 1,
    "Ray": 1, "RayCollision": 1, "BoundingBox": 1, "Matrix": 1, "Quaternion": 1,
    "Shader": 1,
    "LOG_ERROR": 1, "LOG_WARNING": 1, "LOG_INFO": 1,
    "TEXTURE_FILTER_BILINEAR": 1, "TEXTURE_FILTER_POINT": 1,
    "CAMERA_CUSTOM": 1, "CAMERA_FREE": 1, "CAMERA_ORBITAL": 1,
    "CAMERA_FIRST_PERSON": 1, "CAMERA_THIRD_PERSON": 1,
    "CAMERA_PERSPECTIVE": 1, "CAMERA_ORTHOGRAPHIC": 1,
    "MATERIAL_MAP_ALBEDO": 1, "MATERIAL_MAP_METALNESS": 1, "MATERIAL_MAP_NORMAL": 1,
    "MATERIAL_MAP_ROUGHNESS": 1, "MATERIAL_MAP_OCCLUSION": 1,
    "MATERIAL_MAP_EMISSION": 1, "MATERIAL_MAP_HEIGHT": 1,
    "MATERIAL_MAP_CUBEMAP": 1, "MATERIAL_MAP_IRRADIANCE": 1,
    "MATERIAL_MAP_PREFILTER": 1, "MATERIAL_MAP_BRDF": 1,
    "GAMEPAD_AXIS_LEFT_X": 1, "GAMEPAD_AXIS_LEFT_Y": 1,
    "GAMEPAD_AXIS_RIGHT_X": 1, "GAMEPAD_AXIS_RIGHT_Y": 1,
    "GAMEPAD_BUTTON_RIGHT_FACE_DOWN": 1, "GAMEPAD_BUTTON_RIGHT_FACE_RIGHT": 1,
    "GAMEPAD_BUTTON_LEFT_TRIGGER_1": 1, "GAMEPAD_BUTTON_RIGHT_TRIGGER_1": 1
  };

  var PATTERN = new RegExp(
    "(\\/\\/[^\\n]*)" +
    "|(\\/\\*[\\s\\S]*?\\*\\/)" +
    '|("(?:[^"\\\\\\n]|\\\\.)*")' +
    "|('[^'\\n]*')" +
    "|(#[ \\t]*[A-Za-z_]+)" +
    "|(\\b\\d+(?:\\.\\d+)?f?\\b)" +
    "|([A-Za-z_]\\w*)",
    "g"
  );

  function classify(word) {
    if (C_KEYWORDS[word]) return "tok-kw";
    if (RAYLIB_WORDS[word]) return "tok-fn";
    if (/^(KEY_|MOUSE_BUTTON|MOUSE_|TEXTURE_FILTER|LOG_|CAMERA_|MATERIAL_MAP|GAMEPAD_)/.test(word)) return "tok-const";
    if (/^[A-Z][A-Z0-9_]*$/.test(word)) return "tok-const";
    if (/^[A-Z]/.test(word)) return "tok-ty";
    return null;
  }

  function highlight(src) {
    return src.replace(PATTERN, function (m, line, block, str, chr, pre, num, word) {
      if (line || block) return '<span class="tok-com">' + m + "</span>";
      if (str || chr) return '<span class="tok-str">' + m + "</span>";
      if (pre) return '<span class="tok-pre">' + m + "</span>";
      if (num) return '<span class="tok-num">' + m + "</span>";
      var cls = classify(word);
      return cls ? '<span class="' + cls + '">' + m + "</span>" : m;
    });
  }

  function init() {
    document.querySelectorAll("pre.code code").forEach(function (el) {
      el.innerHTML = highlight(el.textContent);
    });

    document.querySelectorAll("pre.code").forEach(function (pre) {
      var btn = document.createElement("button");
      btn.className = "copy-btn";
      btn.type = "button";
      btn.textContent = "Copy";
      btn.addEventListener("click", function () {
        var text = pre.querySelector("code").textContent;
        var done = function () {
          btn.textContent = "Copied!";
          setTimeout(function () { btn.textContent = "Copy"; }, 1500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, done);
        } else {
          var ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(ta);
          done();
        }
      });
      pre.appendChild(btn);
    });

    var path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".sidebar a").forEach(function (a) {
      if (a.getAttribute("href") === path) a.classList.add("active");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
