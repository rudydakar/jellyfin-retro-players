using System;
using System.IO;
using Jellyfin.Plugin.RetroPlayers.Configuration;
using MediaBrowser.Common.Configuration;
using MediaBrowser.Common.Plugins;
using MediaBrowser.Model.Serialization;
using Microsoft.Extensions.Logging;

namespace Jellyfin.Plugin.RetroPlayers;

/// <summary>
/// Adds the retro player skins to the Jellyfin web client.
/// The script is served by <see cref="Api.RetroPlayersController"/>; this class only adds
/// one script tag to the web client's index.html (and removes it on uninstall).
/// </summary>
public class Plugin : BasePlugin<PluginConfiguration>
{
    private const string Marker = "<!-- retro-players -->";
    private const string Tag = Marker + "<script src=\"../RetroPlayers/retro-players.js\" defer></script>";

    private readonly IApplicationPaths _paths;
    private readonly ILogger<Plugin> _logger;

    public Plugin(IApplicationPaths applicationPaths, IXmlSerializer xmlSerializer, ILogger<Plugin> logger)
        : base(applicationPaths, xmlSerializer)
    {
        Instance = this;
        _paths = applicationPaths;
        _logger = logger;
        AddScriptTag();
    }

    public static Plugin? Instance { get; private set; }

    public override string Name => "Retro Players";

    public override Guid Id => Guid.Parse("7da2838c-7f06-425f-9f15-3b7729802b02");

    public override string Description => "Retro hi-fi skins and a 10-band equalizer for the Now Playing page.";

    private string IndexPath => Path.Combine(_paths.WebPath, "index.html");

    public override void OnUninstalling()
    {
        try
        {
            var html = File.ReadAllText(IndexPath);
            if (html.Contains(Tag, StringComparison.Ordinal))
            {
                File.WriteAllText(IndexPath, html.Replace(Tag, string.Empty, StringComparison.Ordinal));
            }
        }
        catch (Exception e)
        {
            _logger.LogWarning(e, "Retro Players: could not remove the script tag from {Path}", IndexPath);
        }

        base.OnUninstalling();
    }

    private void AddScriptTag()
    {
        try
        {
            var html = File.ReadAllText(IndexPath);
            if (html.Contains(Marker, StringComparison.Ordinal))
            {
                return;
            }

            File.WriteAllText(IndexPath, html.Replace("</body>", Tag + "</body>", StringComparison.Ordinal));
            _logger.LogInformation("Retro Players: script tag added to {Path}", IndexPath);
        }
        catch (Exception e)
        {
            _logger.LogWarning(e, "Retro Players: could not add the script tag to {Path}. See README, Manual install.", IndexPath);
        }
    }
}
