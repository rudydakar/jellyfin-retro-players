using Microsoft.AspNetCore.Mvc;

namespace Jellyfin.Plugin.RetroPlayers.Api;

/// <summary>
/// Serves the skins script from the plugin itself, so updating the plugin updates the skins.
/// </summary>
[ApiController]
[Route("RetroPlayers")]
public class RetroPlayersController : ControllerBase
{
    [HttpGet("retro-players.js")]
    public ActionResult GetScript()
    {
        var stream = typeof(Plugin).Assembly.GetManifestResourceStream("Jellyfin.Plugin.RetroPlayers.Web.retro-players.js");
        if (stream is null)
        {
            return NotFound();
        }

        return File(stream, "application/javascript; charset=utf-8");
    }
}
